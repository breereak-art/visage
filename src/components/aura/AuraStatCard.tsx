import { useEffect, useRef, useState } from "react";

interface AuraStatCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta?: number; // percent
  delay?: number;
}

export const AuraStatCard = ({ label, value, prefix, suffix, delta, delay = 0 }: AuraStatCardProps) => {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);

  useEffect(() => {
    const start = prev.current;
    const end = value;
    const duration = 600;
    const t0 = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(start + (end - start) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else prev.current = end;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <div
      className="glass rounded-2xl p-5 md:p-6 animate-fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3">{label}</div>
      <div className="flex items-baseline gap-1.5">
        <span className="font-display text-4xl md:text-5xl text-foreground leading-none">
          {prefix}{display.toLocaleString()}{suffix}
        </span>
      </div>
      {typeof delta === "number" && (
        <div className={`text-xs mt-3 flex items-center gap-1 ${delta >= 0 ? "text-accent" : "text-destructive"}`}>
          <span>{delta >= 0 ? "↑" : "↓"}</span>
          <span>{Math.abs(delta).toFixed(1)}%</span>
          <span className="text-muted-foreground ml-1">vs last hour</span>
        </div>
      )}
    </div>
  );
};
