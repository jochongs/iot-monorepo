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

type Humidity = {
  id: string;
  percent: number;
  created_at: string;
};

type HumidityChartProps = {
  data?: Humidity[];
};

export function HumidityChart({ data = [] }: HumidityChartProps) {
  const chartData = data.map((item) => ({
    time: new Date(item.created_at).toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    humidity: item.percent,
  }));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">습도 (Humidity)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Legend />
          <Line
            isAnimationActive={false}
            type="monotone"
            dataKey="humidity"
            stroke="#3b82f6"
            strokeWidth={2}
            name="습도 (%)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
