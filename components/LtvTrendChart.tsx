import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

function formatMonth(mesISO: string) {
  const [year, month] = mesISO.split("-");
  const date = new Date(Number(year), Number(month) - 1);
  return date.toLocaleDateString("pt-BR", { month: "short", year: "2-digit" });
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload || !payload.length) return null;
  const ltvTotal = payload.find((p: any) => p.dataKey === "ltvTotal")?.value;
  const ltvMedio = payload.find((p: any) => p.dataKey === "ltvMedio")?.value;
  return (
    <div className="bg-white border border-gray-200 rounded p-2 shadow text-xs">
      <div className="font-semibold mb-1">{formatMonth(label)}</div>
      <div>
        LTV Total:{" "}
        {ltvTotal?.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </div>
      <div>
        LTV Médio:{" "}
        {ltvMedio?.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </div>
    </div>
  );
}

type Props = {
  data: { mesISO: string; ltvMedio: number; ltvTotal: number }[];
};

const LtvTrendChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="font-semibold text-lg mb-4">
        Evolução do LTV (12 meses)
      </div>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="mesISO"
              tickFormatter={formatMonth}
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis
              stroke="#6b7280"
              fontSize={12}
              tickFormatter={(v) =>
                v.toLocaleString("pt-BR", { maximumFractionDigits: 0 })
              }
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              align="right"
              iconType="plainline"
              wrapperStyle={{ fontSize: 12 }}
            />
            <Line
              type="monotone"
              dataKey="ltvTotal"
              name="LTV Total"
              stroke="#6366f1"
              strokeWidth={3}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="ltvMedio"
              name="LTV Médio"
              stroke="#10b981"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LtvTrendChart;
