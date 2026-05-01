import { useMemo } from "react";
import { buildBusinessReport } from "../../lib/analytics";
import type { BusinessDataset, ReportPeriod } from "../../types";
import { InsightsPanel } from "./InsightsPanel";
import { InventoryRiskList } from "./InventoryRiskList";
import { ItemPerformanceTable } from "./ItemPerformanceTable";
import { KpiGrid } from "./KpiGrid";
import { ReportChartToggles } from "./ReportChartToggles";

type ReportViewProps = {
  business: BusinessDataset;
  period: ReportPeriod;
};

export function ReportView({ business, period }: ReportViewProps) {
  const report = useMemo(() => buildBusinessReport(business, period), [business, period]);

  return (
    <section className="flex min-w-0 flex-col gap-5">
      <KpiGrid kpis={report.kpis} deltas={report.kpiDeltas} />

      <ReportChartToggles
        revenueTrend={report.revenueTrend}
        categorySales={report.categorySales}
        hourlySales={report.hourlySales}
        expenseBreakdown={report.expenseBreakdown}
      />

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2 2xl:grid-cols-[0.9fr_1fr_1.1fr]">
        <ItemPerformanceTable topItems={report.topItems} slowItems={report.slowItems} />
        <InventoryRiskList risks={report.inventoryRisks} />
        <InsightsPanel insights={report.insights} />
      </section>
    </section>
  );
}
