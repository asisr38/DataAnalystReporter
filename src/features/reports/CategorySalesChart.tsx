import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartPanel } from "../../components/charts/ChartPanel";
import { MetricList } from "../../components/charts/MetricList";
import { chartColors } from "../../components/charts/colors";
import { formatMoney } from "../../lib/analytics";
import type { NamedMetric } from "../../lib/analytics";

export function CategorySalesChart({ data }: { data: NamedMetric[] }) {
  return (
    <ChartPanel title="Category Sales" subtitle="Mix">
      <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_1fr]">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={92}
              paddingAngle={3}
              stroke="rgba(11,15,26,0.5)"
              strokeWidth={2}
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [formatMoney(Number(value)), "Sales"]} />
          </PieChart>
        </ResponsiveContainer>
        <MetricList items={data} />
      </div>
    </ChartPanel>
  );
}
