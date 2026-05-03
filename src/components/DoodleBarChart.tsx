import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface DoodleBarChartProps {
  data: { name: string; value: number }[];
}

const DoodleBarChart = ({ data }: DoodleBarChartProps) => (
  <div className="doodle-border doodle-border-mustard bg-card p-5 animate-bounce-in" style={{ animationDelay: "0.15s" }}>
    <h3 className="text-lg font-bold text-foreground mb-4">📊 Weekly Activity</h3>
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="6 6" stroke="hsl(220 15% 25% / 0.15)" />
        <XAxis dataKey="name" tick={{ fontFamily: "Comic Neue", fontSize: 13 }} stroke="hsl(220 15% 25% / 0.4)" />
        <YAxis tick={{ fontFamily: "Comic Neue", fontSize: 13 }} stroke="hsl(220 15% 25% / 0.4)" />
        <Tooltip
          contentStyle={{
            fontFamily: "Comic Neue",
            border: "2.5px solid hsl(45 90% 60%)",
            borderRadius: "10px 6px 12px 8px",
            boxShadow: "3px 3px 0px hsl(45 90% 60% / 0.3)",
          }}
        />
        <Bar dataKey="value" fill="hsl(45 90% 60%)" radius={[6, 6, 0, 0]} animationDuration={1200} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default DoodleBarChart;
