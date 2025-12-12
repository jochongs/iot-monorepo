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

type Temperature = {
  id: string;
  created_at: string;
  degree: number;
};

type TemperatureChartProps = {
  data?: Temperature[];
};

export function TemperatureChart({ data = [] }: TemperatureChartProps) {
  const chartData = data.map((item) => ({
    time: new Date(item.created_at).toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    temperature: item.degree,
  }));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">온도 (Temperature)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            isAnimationActive={false}
            type="monotone"
            dataKey="temperature"
            stroke="#ef4444"
            strokeWidth={2}
            name="온도 (°C)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
