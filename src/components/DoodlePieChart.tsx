import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = [
  "hsl(4 80% 65%)",
  "hsl(174 55% 50%)",
  "hsl(45 90% 60%)",
  "hsl(270 60% 70%)",
  "hsl(150 50% 65%)",
];

interface DoodlePieChartProps {
  data: { name: string; value: number }[];
}

const DoodlePieChart = ({ data }: DoodlePieChartProps) => (
  <div className="doodle-border doodle-border-lavender bg-card p-5 animate-bounce-in" style={{ animationDelay: "0.3s" }}>
    <h3 className="text-lg font-bold text-foreground mb-4">🍩 Traffic Sources</h3>
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={90}
          innerRadius={45}
          dataKey="value"
          stroke="hsl(40 33% 96%)"
          strokeWidth={3}
          animationDuration={1400}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            fontFamily: "Comic Neue",
            border: "2.5px solid hsl(270 60% 70%)",
            borderRadius: "8px 12px 6px 10px",
            boxShadow: "3px 3px 0px hsl(270 60% 70% / 0.3)",
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export default DoodlePieChart;
