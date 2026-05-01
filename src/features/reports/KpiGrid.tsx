import { BarChart3, DollarSign, LineChart, PackageSearch, ReceiptText, TrendingUp } from "lucide-react";
import { KpiCard } from "../../components/charts/KpiCard";
import { formatMoney } from "../../lib/analytics";
import type { KpiDelta, KpiSummary } from "../../lib/analytics";

type KpiGridProps = {
  kpis: KpiSummary;
  deltas: KpiDelta;
};

export function KpiGrid({ kpis, deltas }: KpiGridProps) {
  return (
    <section
      className="grid grid-cols-2 gap-2 min-[520px]:grid-cols-3 xl:grid-cols-6"
      aria-label="Key performance indicators"
    >
      <KpiCard icon={<DollarSign size={16} />} label="Revenue" value={formatMoney(kpis.revenue)} delta={deltas.revenue} />
      <KpiCard
        icon={<ReceiptText size={16} />}
        label="Expenses"
        value={formatMoney(kpis.expenses)}
        delta={deltas.expenses}
        invertDelta
      />
      <KpiCard
        icon={<TrendingUp size={16} />}
        label="Net Profit"
        value={formatMoney(kpis.netProfit)}
        status={kpis.netProfit >= 0 ? "good" : "bad"}
        delta={deltas.netProfit}
      />
      <KpiCard
        icon={<PackageSearch size={16} />}
        label="Items Sold"
        value={kpis.itemsSold.toLocaleString()}
        delta={deltas.itemsSold}
      />
      <KpiCard
        icon={<LineChart size={16} />}
        label="Avg. Order"
        value={formatMoney(kpis.averageOrderValue)}
        delta={deltas.averageOrderValue}
      />
      <KpiCard
        icon={<BarChart3 size={16} />}
        label="Gross Margin"
        value={`${kpis.grossMarginPercent.toFixed(1)}%`}
        delta={deltas.grossMarginPercent}
        deltaSuffix="%"
      />
    </section>
  );
}
