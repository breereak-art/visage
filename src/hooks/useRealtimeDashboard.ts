import { useEffect, useState, useCallback, useRef } from "react";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import type { TimeRange } from "@/components/DashboardControls";

export interface DashboardMetrics {
  users: number;
  revenue: number;
  orders: number;
  rating: number;
  lineData: { name: string; value: number }[];
  barData: { name: string; value: number }[];
  pieData: { name: string; value: number }[];
}

const SOURCES = ["Direct", "Social", "Search", "Email", "Referral"];

const rangeMs = (r: TimeRange) =>
  r === "1h" ? 60 * 60 * 1000 : r === "24h" ? 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000;

const buildBuckets = (r: TimeRange) => {
  const buckets: { name: string; ts: number; value: number }[] = [];
  const now = Date.now();
  if (r === "1h") {
    for (let i = 11; i >= 0; i--) {
      const t = now - i * 5 * 60 * 1000;
      buckets.push({ name: new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), ts: t, value: 0 });
    }
  } else if (r === "24h") {
    for (let i = 23; i >= 0; i--) {
      const t = now - i * 60 * 60 * 1000;
      buckets.push({ name: new Date(t).getHours() + "h", ts: t, value: 0 });
    }
  } else {
    for (let i = 6; i >= 0; i--) {
      const t = now - i * 24 * 60 * 60 * 1000;
      buckets.push({ name: new Date(t).toLocaleDateString([], { weekday: "short" }), ts: t, value: 0 });
    }
  }
  return buckets;
};

const bucketSize = (r: TimeRange) =>
  r === "1h" ? 5 * 60 * 1000 : r === "24h" ? 60 * 60 * 1000 : 24 * 60 * 60 * 1000;

interface Options {
  range: TimeRange;
  paused: boolean;
}

export const useRealtimeDashboard = ({ range, paused }: Options) => {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    users: 0, revenue: 0, orders: 0, rating: 0,
    lineData: buildBuckets(range).map(({ name, value }) => ({ name, value })),
    barData: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => ({ name: d, value: 0 })),
    pieData: SOURCES.map((s) => ({ name: s, value: 0 })),
  });
  const [connected, setConnected] = useState(false);
  const [eventCount, setEventCount] = useState(0);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  // Recompute metrics from DB whenever range changes
  const recompute = useCallback(async (r: TimeRange) => {
    if (!isSupabaseConfigured) return;

    const since = new Date(Date.now() - rangeMs(r)).toISOString();
    const { data } = await supabase
      .from("dashboard_events")
      .select("event_type, value, source, created_at")
      .gte("created_at", since)
      .order("created_at", { ascending: true });

    if (!data) return;

    const buckets = buildBuckets(r);
    const bSize = bucketSize(r);
    const dayBuckets = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => ({ name: d, value: 0 }));
    const sourceBuckets = SOURCES.map((s) => ({ name: s, value: 0 }));
    let users = 0, revenue = 0, orders = 0, rating = 0;

    for (const e of data) {
      const t = new Date(e.created_at).getTime();
      const val = Number(e.value) || 1;

      if (e.event_type === "signup") users += val;
      else if (e.event_type === "order") { orders += 1; revenue += val; }
      else if (e.event_type === "review") rating = Math.min(50, rating + val);

      // line bucket
      for (const b of buckets) {
        if (t >= b.ts && t < b.ts + bSize) { b.value += 1; break; }
      }
      // day-of-week bar
      const dow = new Date(t).getDay();
      const dowIdx = dow === 0 ? 6 : dow - 1; // Mon=0
      dayBuckets[dowIdx].value += 1;
      // source pie
      const si = SOURCES.indexOf(e.source);
      if (si >= 0) sourceBuckets[si].value += val;
      else sourceBuckets[0].value += val;
    }

    setMetrics({
      users, revenue, orders, rating,
      lineData: buckets.map(({ name, value }) => ({ name, value })),
      barData: dayBuckets,
      pieData: sourceBuckets,
    });
  }, []);

  useEffect(() => { recompute(range); }, [range, recompute]);

  // Realtime subscription — re-aggregates current range bucket when paused=false
  useEffect(() => {
    if (!isSupabaseConfigured) {
      setConnected(false);
      return;
    }

    const channel = supabase
      .channel("dashboard-live")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "dashboard_events" }, () => {
        if (pausedRef.current) return;
        setEventCount((c) => c + 1);
        // light refresh
        recompute(range);
      })
      .subscribe((status) => setConnected(status === "SUBSCRIBED"));
    return () => { supabase.removeChannel(channel); };
  }, [range, recompute]);

  // Simulator — also pauses
  useEffect(() => {
    const types = ["signup", "order", "pageview", "error", "review"] as const;
    const tick = () => {
      if (pausedRef.current) return;
      const type = types[Math.floor(Math.random() * types.length)];
      const source = SOURCES[Math.floor(Math.random() * SOURCES.length)];
      const value = type === "order" ? Math.floor(Math.random() * 200) + 10
        : type === "review" ? Math.floor(Math.random() * 3) + 1
        : Math.floor(Math.random() * 5) + 1;
      if (!isSupabaseConfigured) {
        setEventCount((count) => count + 1);
        setMetrics((current) => {
          const nextLineData = [
            ...current.lineData.slice(1),
            { name: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), value },
          ];
          const nextBarData = current.barData.map((item) =>
            item.name === new Date().toLocaleDateString([], { weekday: "short" }).slice(0, 3)
              ? { ...item, value: item.value + 1 }
              : item
          );
          const nextPieData = current.pieData.map((item) =>
            item.name === source ? { ...item, value: item.value + value } : item
          );

          return {
            users: current.users + (type === "signup" ? value : 0),
            revenue: current.revenue + (type === "order" ? value : 0),
            orders: current.orders + (type === "order" ? 1 : 0),
            rating: Math.min(50, current.rating + (type === "review" ? value : 0)),
            lineData: nextLineData,
            barData: nextBarData,
            pieData: nextPieData,
          };
        });
        return;
      }
      supabase.from("dashboard_events").insert({ event_type: type, value, source }).then(() => {});
    };
    const id = setInterval(tick, 3000);
    tick();
    return () => clearInterval(id);
  }, []);

  return { metrics, connected, eventCount };
};
