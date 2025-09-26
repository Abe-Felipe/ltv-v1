import { LineChart, Line, ResponsiveContainer } from "recharts";

export interface SparklineProps {
  data: { value: number }[];
  color?: string;
}

export function Sparkline({ data, color = "#2563eb" }: SparklineProps) {
  return (
    <ResponsiveContainer width="100%" height={32}>
      <LineChart data={data} margin={{ top: 8, bottom: 8, left: 0, right: 0 }}>
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
