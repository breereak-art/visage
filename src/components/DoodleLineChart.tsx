import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface DoodleLineChartProps {
  data: { name: string; visitors: number; sales: number }[];
}

const DoodleLineChart = ({ data }: DoodleLineChartProps) => (
  <div className="doodle-border doodle-border-teal bg-card p-5 animate-bounce-in">
    <h3 className="text-lg font-bold text-foreground mb-4">📈 Visitors & Sales</h3>
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="6 6" stroke="hsl(220 15% 25% / 0.15)" />
        <XAxis dataKey="name" tick={{ fontFamily: "Comic Neue", fontSize: 13 }} stroke="hsl(220 15% 25% / 0.4)" />
        <YAxis tick={{ fontFamily: "Comic Neue", fontSize: 13 }} stroke="hsl(220 15% 25% / 0.4)" />
        <Tooltip
          contentStyle={{
            fontFamily: "Comic Neue",
            border: "2.5px solid hsl(174 55% 50%)",
            borderRadius: "8px 12px 6px 10px",
            boxShadow: "3px 3px 0px hsl(174 55% 50% / 0.3)",
          }}
        />
        <Line
          type="monotone"
          dataKey="visitors"
          stroke="hsl(4 80% 65%)"
          strokeWidth={3}
          dot={{ r: 5, strokeWidth: 2 }}
          animationDuration={1500}
        />
        <Line
          type="monotone"
          dataKey="sales"
          stroke="hsl(174 55% 50%)"
          strokeWidth={3}
          dot={{ r: 5, strokeWidth: 2 }}
          animationDuration={1800}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default DoodleLineChart;
