import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartPanel } from "../../components/charts/ChartPanel";
import { chartTheme } from "../../components/charts/colors";
import { formatMoney } from "../../lib/analytics";
import type { TimeMetric } from "../../lib/analytics";

const tooltipFormatter = (value: unknown) => [formatMoney(Number(value)), "Sales"] as [string, string];

export function HourlySalesChart({ data }: { data: TimeMetric[] }) {
  return (
    <ChartPanel title="Sales by Hour" subtitle="Peak windows">
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity={1} />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.7} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fill: chartTheme.axis, fontSize: 11 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: chartTheme.axis, fontSize: 11 }}
            tickFormatter={(value) => `$${Number(value)}`}
            width={52}
          />
          <Tooltip formatter={tooltipFormatter} cursor={{ fill: "rgba(99, 102, 241, 0.08)" }} />
          <Bar dataKey="revenue" radius={[6, 6, 0, 0]} fill="url(#barGradient)" />
        </BarChart>
      </ResponsiveContainer>
    </ChartPanel>
  );
}
