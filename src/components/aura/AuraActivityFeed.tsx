import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface EventRow {
  id: string;
  event_type: string;
  source: string;
  value: number;
  created_at: string;
}

export const AuraActivityFeed = () => {
  const [events, setEvents] = useState<EventRow[]>([]);

  useEffect(() => {
    supabase
      .from("dashboard_events")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(8)
      .then(({ data }) => data && setEvents(data));

    const channel = supabase
      .channel("aura-feed")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "dashboard_events" }, (payload) => {
        setEvents((prev) => [payload.new as EventRow, ...prev].slice(0, 8));
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  const fmt = (iso: string) => {
    const diff = (Date.now() - new Date(iso).getTime()) / 1000;
    if (diff < 60) return `${Math.floor(diff)}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return (
    <div className="glass rounded-2xl p-5 md:p-6 animate-fade-up" style={{ animationDelay: "250ms" }}>
      <div className="flex items-center justify-between mb-5">
        <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Live activity</div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span>Streaming</span>
        </div>
      </div>
      <div className="space-y-2 max-h-[260px] overflow-y-auto -mx-2 px-2">
        {events.length === 0 && (
          <div className="text-sm text-muted-foreground py-8 text-center">Waiting for events...</div>
        )}
        {events.map((e) => (
          <div
            key={e.id}
            className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-muted/40 transition-colors animate-fade-up"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-medium text-foreground truncate capitalize">{e.event_type.replace(/_/g, " ")}</div>
                <div className="text-xs text-muted-foreground truncate">{e.source}</div>
              </div>
            </div>
            <div className="text-xs text-muted-foreground tabular-nums shrink-0 ml-3">{fmt(e.created_at)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
