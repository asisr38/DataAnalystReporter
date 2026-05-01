import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartPanel } from "../../components/charts/ChartPanel";
import { chartTheme } from "../../components/charts/colors";
import { formatMoney } from "../../lib/analytics";
import type { TimeMetric } from "../../lib/analytics";

const tooltipFormatter = (value: unknown) => [formatMoney(Number(value)), "Sales"] as [string, string];

export function RevenueTrendChart({ data }: { data: TimeMetric[] }) {
  return (
    <ChartPanel title="Revenue Trend" subtitle="Daily">
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={chartTheme.primaryGradientFrom} stopOpacity={0.6} />
              <stop offset="100%" stopColor={chartTheme.primaryGradientTo} stopOpacity={0} />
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
          <Tooltip formatter={tooltipFormatter} cursor={{ stroke: chartTheme.primary, strokeOpacity: 0.3 }} />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke={chartTheme.primary}
            strokeWidth={2.5}
            fill="url(#revGradient)"
            dot={{ r: 3, fill: chartTheme.primary, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "#fff", stroke: chartTheme.primary, strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartPanel>
  );
}
