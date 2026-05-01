import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartPanel } from "../../components/charts/ChartPanel";
import { chartTheme } from "../../components/charts/colors";
import { formatMoney } from "../../lib/analytics";
import type { NamedMetric } from "../../lib/analytics";

export function ExpenseMixChart({ data }: { data: NamedMetric[] }) {
  return (
    <ChartPanel title="Expense Mix" subtitle="By category">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} layout="vertical" margin={{ top: 12, right: 12, left: 12, bottom: 0 }}>
          <defs>
            <linearGradient id="expGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#f472b6" stopOpacity={0.85} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} horizontal={false} />
          <XAxis
            type="number"
            tickLine={false}
            axisLine={false}
            tick={{ fill: chartTheme.axis, fontSize: 11 }}
            tickFormatter={(value) => `$${Number(value)}`}
          />
          <YAxis
            type="category"
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tick={{ fill: chartTheme.axis, fontSize: 11 }}
            width={100}
          />
          <Tooltip
            formatter={(value) => [formatMoney(Number(value)), "Expense"]}
            cursor={{ fill: "rgba(99, 102, 241, 0.06)" }}
          />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} fill="url(#expGradient)" />
        </BarChart>
      </ResponsiveContainer>
    </ChartPanel>
  );
}
