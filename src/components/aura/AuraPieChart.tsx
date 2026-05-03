import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface Props {
  data: { name: string; value: number }[];
  title: string;
}

const COLORS = [
  "hsl(var(--accent))",
  "hsl(var(--accent) / 0.7)",
  "hsl(var(--accent) / 0.5)",
  "hsl(var(--accent) / 0.3)",
];

export const AuraPieChart = ({ data, title }: Props) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="glass rounded-2xl p-5 md:p-6 animate-fade-up" style={{ animationDelay: "200ms" }}>
      <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-5">{title}</div>
      <div className="flex items-center gap-6">
        <ResponsiveContainer width={140} height={140}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={45}
              outerRadius={65}
              paddingAngle={2}
              stroke="none"
              animationDuration={800}
            >
              {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 12,
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2.5">
          {data.map((d, i) => (
            <div key={d.name} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                <span className="text-muted-foreground">{d.name}</span>
              </div>
              <span className="font-medium tabular-nums">{((d.value / total) * 100).toFixed(0)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
