import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

interface Props {
  data: { name: string; value: number }[];
  title: string;
  subtitle?: string;
}

export const AuraBarChart = ({ data, title, subtitle }: Props) => (
  <div className="glass rounded-2xl p-5 md:p-6 animate-fade-up" style={{ animationDelay: "150ms" }}>
    <div className="flex items-end justify-between mb-5">
      <div>
        <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-1">{title}</div>
        {subtitle && <div className="font-display text-2xl text-foreground leading-tight">{subtitle}</div>}
      </div>
    </div>
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <CartesianGrid stroke="hsl(var(--border) / 0.4)" vertical={false} />
        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
        <Tooltip
          cursor={{ fill: "hsl(var(--muted) / 0.5)" }}
          contentStyle={{
            background: "hsl(var(--popover))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 12,
            fontSize: 12,
          }}
        />
        <Bar dataKey="value" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} animationDuration={800} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);
