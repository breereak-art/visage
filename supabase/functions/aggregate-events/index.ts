import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Aggregate events from the last 2 hours into hourly buckets
    const { data: events, error } = await supabase
      .from("dashboard_events")
      .select("event_type, source, value, created_at")
      .gte("created_at", new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString());

    if (error) throw error;

    const buckets = new Map<string, { hour_bucket: string; event_type: string; source: string; count: number; sum_value: number }>();

    for (const e of events ?? []) {
      const d = new Date(e.created_at);
      d.setMinutes(0, 0, 0);
      const hour = d.toISOString();
      const key = `${hour}|${e.event_type}|${e.source}`;
      const cur = buckets.get(key) ?? { hour_bucket: hour, event_type: e.event_type, source: e.source, count: 0, sum_value: 0 };
      cur.count += 1;
      cur.sum_value += Number(e.value);
      buckets.set(key, cur);
    }

    const rows = Array.from(buckets.values());
    if (rows.length > 0) {
      const { error: upErr } = await supabase
        .from("dashboard_rollups")
        .upsert(rows, { onConflict: "hour_bucket,event_type,source" });
      if (upErr) throw upErr;
    }

    return new Response(JSON.stringify({ ok: true, buckets: rows.length, events: events?.length ?? 0 }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
