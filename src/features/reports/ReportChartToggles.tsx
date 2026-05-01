import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { MetricList } from "../../components/charts/MetricList";
import { chartColors, chartTheme } from "../../components/charts/colors";
import { formatMoney } from "../../lib/analytics";
import type { NamedMetric, TimeMetric } from "../../lib/analytics";
import { cn } from "../../lib/cn";

type SalesView = "trend" | "category";
type OperationsView = "hourly" | "expenses";

type ReportChartTogglesProps = {
  revenueTrend: TimeMetric[];
  categorySales: NamedMetric[];
  hourlySales: TimeMetric[];
  expenseBreakdown: NamedMetric[];
};

const salesTabs: { value: SalesView; label: string }[] = [
  { value: "trend", label: "Revenue Trend" },
  { value: "category", label: "Category Sales" },
];

const operationsTabs: { value: OperationsView; label: string }[] = [
  { value: "hourly", label: "Sales by Hour" },
  { value: "expenses", label: "Expense Mix" },
];

const salesTooltipFormatter = (value: unknown) => [formatMoney(Number(value)), "Sales"] as [string, string];

export function ReportChartToggles({
  revenueTrend,
  categorySales,
  hourlySales,
  expenseBreakdown,
}: ReportChartTogglesProps) {
  const [salesView, setSalesView] = useState<SalesView>("trend");
  const [operationsView, setOperationsView] = useState<OperationsView>("hourly");

  return (
    <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <TogglePanel
        title="Sales Performance"
        subtitle={salesView === "trend" ? "Daily revenue over time" : "Revenue by item category"}
        tabs={salesTabs}
        value={salesView}
        onChange={setSalesView}
      >
        {salesView === "trend" ? (
          <RevenueTrendContent data={revenueTrend} />
        ) : (
          <CategorySalesContent data={categorySales} />
        )}
      </TogglePanel>

      <TogglePanel
        title="Operations Mix"
        subtitle={operationsView === "hourly" ? "Peak sales windows" : "Spend by expense category"}
        tabs={operationsTabs}
        value={operationsView}
        onChange={setOperationsView}
      >
        {operationsView === "hourly" ? (
          <HourlySalesContent data={hourlySales} />
        ) : (
          <ExpenseMixContent data={expenseBreakdown} />
        )}
      </TogglePanel>
    </section>
  );
}

function TogglePanel<T extends string>({
  title,
  subtitle,
  tabs,
  value,
  onChange,
  children,
}: {
  title: string;
  subtitle: string;
  tabs: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  children: React.ReactNode;
}) {
  return (
    <section className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-5 backdrop-blur-xl transition hover:border-line-strong hover:bg-surface-strong">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="mb-4 flex flex-col gap-3 min-[560px]:flex-row min-[560px]:items-start min-[560px]:justify-between">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-fg">{title}</h3>
          <p className="mt-1 text-xs text-fg-subtle">{subtitle}</p>
        </div>
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-surface-strong p-1 ring-1 ring-line">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => onChange(tab.value)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition",
                value === tab.value
                  ? "bg-gradient-to-b from-brand-from to-brand-to text-white shadow-md shadow-indigo-900/20"
                  : "text-fg-muted hover:bg-surface-hover hover:text-fg",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {children}
    </section>
  );
}

function RevenueTrendContent({ data }: { data: TimeMetric[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="combinedRevGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chartTheme.primaryGradientFrom} stopOpacity={0.6} />
            <stop offset="100%" stopColor={chartTheme.primaryGradientTo} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: chartTheme.axis, fontSize: 11 }} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: chartTheme.axis, fontSize: 11 }}
          tickFormatter={(val) => `$${Number(val)}`}
          width={52}
        />
        <Tooltip formatter={salesTooltipFormatter} cursor={{ stroke: chartTheme.primary, strokeOpacity: 0.3 }} />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke={chartTheme.primary}
          strokeWidth={2.5}
          fill="url(#combinedRevGradient)"
          dot={{ r: 3, fill: chartTheme.primary, strokeWidth: 0 }}
          activeDot={{ r: 5, fill: "#fff", stroke: chartTheme.primary, strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function CategorySalesContent({ data }: { data: NamedMetric[] }) {
  return (
    <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[0.9fr_1.1fr]">
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={68}
            outerRadius={108}
            paddingAngle={3}
            stroke="rgba(11,15,26,0.5)"
            strokeWidth={2}
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(val) => [formatMoney(Number(val)), "Sales"]} />
        </PieChart>
      </ResponsiveContainer>
      <div className="max-h-[280px] overflow-auto pr-1 scrollbar-thin">
        <MetricList items={data} />
      </div>
    </div>
  );
}

function HourlySalesContent({ data }: { data: TimeMetric[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="combinedBarGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity={1} />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.7} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: chartTheme.axis, fontSize: 11 }} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: chartTheme.axis, fontSize: 11 }}
          tickFormatter={(val) => `$${Number(val)}`}
          width={52}
        />
        <Tooltip formatter={salesTooltipFormatter} cursor={{ fill: "rgba(99, 102, 241, 0.08)" }} />
        <Bar dataKey="revenue" radius={[6, 6, 0, 0]} fill="url(#combinedBarGradient)" />
      </BarChart>
    </ResponsiveContainer>
  );
}

function ExpenseMixContent({ data }: { data: NamedMetric[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ top: 12, right: 12, left: 12, bottom: 0 }}>
        <defs>
          <linearGradient id="combinedExpGradient" x1="0" y1="0" x2="1" y2="0">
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
          tickFormatter={(val) => `$${Number(val)}`}
        />
        <YAxis
          type="category"
          dataKey="name"
          tickLine={false}
          axisLine={false}
          tick={{ fill: chartTheme.axis, fontSize: 11 }}
          width={104}
        />
        <Tooltip
          formatter={(val) => [formatMoney(Number(val)), "Expense"]}
          cursor={{ fill: "rgba(99, 102, 241, 0.06)" }}
        />
        <Bar dataKey="value" radius={[0, 6, 6, 0]} fill="url(#combinedExpGradient)" />
      </BarChart>
    </ResponsiveContainer>
  );
}
