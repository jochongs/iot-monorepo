import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type CO2 = {
  id: string;
  ppm: number;
  created_at: string;
};

type Co2ChartProps = {
  data?: CO2[];
};

export function Co2Chart({ data = [] }: Co2ChartProps) {
  const chartData = data.map((item) => ({
    time: new Date(item.created_at).toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    co2: item.ppm,
  }));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">이산화탄소 (CO2)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis domain={[0, 7500]} />
          <Tooltip />
          <Legend />
          <Line
            isAnimationActive={false}
            type="monotone"
            dataKey="co2"
            stroke="#10b981"
            strokeWidth={2}
            name="CO2 (ppm)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
