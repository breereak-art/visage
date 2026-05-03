import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

interface Props {
  data: { name: string; value: number }[];
  title: string;
  subtitle?: string;
}

export const AuraAreaChart = ({ data, title, subtitle }: Props) => (
  <div className="glass rounded-2xl p-5 md:p-6 animate-fade-up" style={{ animationDelay: "100ms" }}>
    <div className="flex items-end justify-between mb-5">
      <div>
        <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-1">{title}</div>
        {subtitle && <div className="font-display text-2xl text-foreground leading-tight">{subtitle}</div>}
      </div>
    </div>
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="auraFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.35} />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="hsl(var(--border) / 0.4)" strokeDasharray="0" vertical={false} />
        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{
            background: "hsl(var(--popover))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 12,
            fontSize: 12,
            boxShadow: "0 8px 32px rgb(0 0 0 / 0.12)",
          }}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke="hsl(var(--accent))"
          strokeWidth={2}
          fill="url(#auraFill)"
          animationDuration={800}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);
