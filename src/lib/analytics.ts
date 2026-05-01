import type {
  BusinessDataset,
  BusinessInsight,
  ExpenseRecord,
  InventoryItem,
  ReportPeriod,
  SaleTransaction,
} from "../types";

export type KpiSummary = {
  revenue: number;
  expenses: number;
  grossProfit: number;
  netProfit: number;
  orders: number;
  itemsSold: number;
  averageOrderValue: number;
  grossMarginPercent: number;
};

export type ItemPerformance = {
  itemId: string;
  itemName: string;
  category: string;
  quantity: number;
  revenue: number;
  grossProfit: number;
  marginPercent: number;
};

export type NamedMetric = {
  name: string;
  value: number;
};

export type TimeMetric = {
  label: string;
  revenue: number;
};

export type InventoryRisk = InventoryItem & {
  reason: string;
  severity: "low-stock" | "slow-moving";
};

export type KpiDelta = {
  revenue: number;
  expenses: number;
  netProfit: number;
  itemsSold: number;
  averageOrderValue: number;
  grossMarginPercent: number;
};

export type BusinessReport = {
  period: ReportPeriod;
  business: Pick<BusinessDataset, "id" | "name" | "description">;
  kpis: KpiSummary;
  priorKpis: KpiSummary;
  kpiDeltas: KpiDelta;
  revenueTrend: TimeMetric[];
  hourlySales: TimeMetric[];
  categorySales: NamedMetric[];
  expenseBreakdown: NamedMetric[];
  topItems: ItemPerformance[];
  slowItems: ItemPerformance[];
  inventoryRisks: InventoryRisk[];
  insights: BusinessInsight[];
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const periodDays: Record<ReportPeriod, number> = {
  daily: 1,
  weekly: 7,
  monthly: 31,
  yearly: 366,
};

const toDate = (value: string) => new Date(value);

const dateKey = (value: string) => value.slice(0, 10);

const dayLabel = (value: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(toDate(value));

const hourLabel = (hour: number) => {
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour} ${suffix}`;
};

export const formatMoney = (amount: number) => currency.format(amount);

export function getDateRange(transactions: SaleTransaction[], period: ReportPeriod) {
  const latestTime = Math.max(...transactions.map((transaction) => toDate(transaction.soldAt).getTime()));
  const end = new Date(latestTime);
  const start = new Date(latestTime);
  start.setDate(start.getDate() - (periodDays[period] - 1));
  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);

  return { start, end };
}

export function filterTransactions(transactions: SaleTransaction[], period: ReportPeriod) {
  const { start, end } = getDateRange(transactions, period);
  return transactions.filter((transaction) => {
    const soldAt = toDate(transaction.soldAt);
    return soldAt >= start && soldAt <= end;
  });
}

export function filterExpenses(expenses: ExpenseRecord[], transactions: SaleTransaction[], period: ReportPeriod) {
  const { start, end } = getDateRange(transactions, period);
  return expenses.filter((expense) => {
    const paidAt = toDate(expense.paidAt);
    return paidAt >= start && paidAt <= end;
  });
}

export function calculateKpis(transactions: SaleTransaction[], expenses: ExpenseRecord[]): KpiSummary {
  const revenue = transactions.reduce((sum, transaction) => sum + transaction.quantity * transaction.unitPrice, 0);
  const costOfGoods = transactions.reduce((sum, transaction) => sum + transaction.quantity * transaction.unitCost, 0);
  const expenseTotal = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const grossProfit = revenue - costOfGoods;
  const netProfit = grossProfit - expenseTotal;
  const orders = transactions.length;
  const itemsSold = transactions.reduce((sum, transaction) => sum + transaction.quantity, 0);

  return {
    revenue,
    expenses: expenseTotal,
    grossProfit,
    netProfit,
    orders,
    itemsSold,
    averageOrderValue: orders === 0 ? 0 : revenue / orders,
    grossMarginPercent: revenue === 0 ? 0 : (grossProfit / revenue) * 100,
  };
}

export function getItemPerformance(transactions: SaleTransaction[]) {
  const items = new Map<string, ItemPerformance>();

  for (const transaction of transactions) {
    const existing = items.get(transaction.itemId) ?? {
      itemId: transaction.itemId,
      itemName: transaction.itemName,
      category: transaction.category,
      quantity: 0,
      revenue: 0,
      grossProfit: 0,
      marginPercent: 0,
    };

    existing.quantity += transaction.quantity;
    existing.revenue += transaction.quantity * transaction.unitPrice;
    existing.grossProfit += transaction.quantity * (transaction.unitPrice - transaction.unitCost);
    existing.marginPercent = existing.revenue === 0 ? 0 : (existing.grossProfit / existing.revenue) * 100;
    items.set(transaction.itemId, existing);
  }

  return [...items.values()].sort((a, b) => b.revenue - a.revenue);
}

export function getRevenueTrend(transactions: SaleTransaction[]) {
  const totals = new Map<string, number>();

  for (const transaction of transactions) {
    const key = dateKey(transaction.soldAt);
    totals.set(key, (totals.get(key) ?? 0) + transaction.quantity * transaction.unitPrice);
  }

  return [...totals.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, revenue]) => ({ label: dayLabel(date), revenue }));
}

export function getHourlySales(transactions: SaleTransaction[]) {
  const totals = new Map<number, number>();

  for (const transaction of transactions) {
    const hour = toDate(transaction.soldAt).getHours();
    totals.set(hour, (totals.get(hour) ?? 0) + transaction.quantity * transaction.unitPrice);
  }

  return [...totals.entries()]
    .sort(([a], [b]) => a - b)
    .map(([hour, revenue]) => ({ label: hourLabel(hour), revenue }));
}

export function getCategorySales(transactions: SaleTransaction[]) {
  return groupNamedMetrics(transactions, (transaction) => transaction.category, (transaction) => transaction.quantity * transaction.unitPrice);
}

export function getExpenseBreakdown(expenses: ExpenseRecord[]) {
  return groupNamedMetrics(expenses, (expense) => expense.category, (expense) => expense.amount);
}

export function getInventoryRisks(inventory: InventoryItem[]): InventoryRisk[] {
  return inventory
    .flatMap((item) => {
      const risks: InventoryRisk[] = [];

      if (item.currentStock <= item.reorderPoint) {
        risks.push({
          ...item,
          severity: "low-stock",
          reason: `${item.itemName} is at or below its reorder point.`,
        });
      }

      if (item.daysSinceLastSale >= 5) {
        risks.push({
          ...item,
          severity: "slow-moving",
          reason: `${item.itemName} has not sold in ${item.daysSinceLastSale} days.`,
        });
      }

      return risks;
    })
    .sort((a, b) => {
      if (a.severity !== b.severity) {
        return a.severity === "low-stock" ? -1 : 1;
      }

      return b.daysSinceLastSale - a.daysSinceLastSale;
    });
}

export function getPriorDateRange(transactions: SaleTransaction[], period: ReportPeriod) {
  const { start } = getDateRange(transactions, period);
  const priorEnd = new Date(start.getTime() - 1);
  const priorStart = new Date(priorEnd);
  priorStart.setDate(priorStart.getDate() - (periodDays[period] - 1));
  priorStart.setHours(0, 0, 0, 0);
  priorEnd.setHours(23, 59, 59, 999);
  return { start: priorStart, end: priorEnd };
}

function pctDelta(current: number, prior: number) {
  if (prior === 0) return current === 0 ? 0 : 100;
  return ((current - prior) / Math.abs(prior)) * 100;
}

export function calculateKpiDeltas(current: KpiSummary, prior: KpiSummary): KpiDelta {
  return {
    revenue: pctDelta(current.revenue, prior.revenue),
    expenses: pctDelta(current.expenses, prior.expenses),
    netProfit: pctDelta(current.netProfit, prior.netProfit),
    itemsSold: pctDelta(current.itemsSold, prior.itemsSold),
    averageOrderValue: pctDelta(current.averageOrderValue, prior.averageOrderValue),
    grossMarginPercent: current.grossMarginPercent - prior.grossMarginPercent,
  };
}

export function buildBusinessReport(dataset: BusinessDataset, period: ReportPeriod): BusinessReport {
  const transactions = filterTransactions(dataset.transactions, period);
  const expenses = filterExpenses(dataset.expenses, dataset.transactions, period);
  const kpis = calculateKpis(transactions, expenses);

  const prior = getPriorDateRange(dataset.transactions, period);
  const priorTransactions = dataset.transactions.filter((t) => {
    const at = toDate(t.soldAt);
    return at >= prior.start && at <= prior.end;
  });
  const priorExpenses = dataset.expenses.filter((e) => {
    const at = toDate(e.paidAt);
    return at >= prior.start && at <= prior.end;
  });
  const priorKpis = calculateKpis(priorTransactions, priorExpenses);
  const kpiDeltas = calculateKpiDeltas(kpis, priorKpis);
  const itemPerformance = getItemPerformance(transactions);
  const categorySales = getCategorySales(transactions);
  const hourlySales = getHourlySales(transactions);
  const inventoryRisks = getInventoryRisks(dataset.inventory);

  const report: BusinessReport = {
    period,
    business: {
      id: dataset.id,
      name: dataset.name,
      description: dataset.description,
    },
    kpis,
    priorKpis,
    kpiDeltas,
    revenueTrend: getRevenueTrend(transactions),
    hourlySales,
    categorySales,
    expenseBreakdown: getExpenseBreakdown(expenses),
    topItems: itemPerformance.slice(0, 5),
    slowItems: [...itemPerformance].sort((a, b) => a.quantity - b.quantity).slice(0, 5),
    inventoryRisks,
    insights: [],
  };

  report.insights = generateInsights(report);
  return report;
}

function groupNamedMetrics<T>(rows: T[], getName: (row: T) => string, getValue: (row: T) => number) {
  const totals = new Map<string, number>();

  for (const row of rows) {
    const name = getName(row);
    totals.set(name, (totals.get(name) ?? 0) + getValue(row));
  }

  return [...totals.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

function generateInsights(report: BusinessReport): BusinessInsight[] {
  const insights: BusinessInsight[] = [];
  const [topItem] = report.topItems;
  const [slowItem] = report.slowItems;
  const [topCategory] = report.categorySales;
  const [peakHour] = [...report.hourlySales].sort((a, b) => b.revenue - a.revenue);
  const lowStockCount = report.inventoryRisks.filter((risk) => risk.severity === "low-stock").length;
  const slowMovingCount = report.inventoryRisks.filter((risk) => risk.severity === "slow-moving").length;

  if (topItem) {
    insights.push({
      title: `${topItem.itemName} is the leading item`,
      detail: `${topItem.itemName} generated ${formatMoney(topItem.revenue)} and ${topItem.quantity} units sold. Consider keeping it visible in promotions and making sure inventory stays healthy.`,
      severity: "positive",
    });
  }

  if (slowItem && slowItem.itemId !== topItem?.itemId) {
    insights.push({
      title: `${slowItem.itemName} needs attention`,
      detail: `${slowItem.itemName} sold only ${slowItem.quantity} units in this report period. Review placement, pricing, or bundling before restocking heavily.`,
      severity: "warning",
    });
  }

  if (topCategory) {
    insights.push({
      title: `${topCategory.name} is the strongest category`,
      detail: `${topCategory.name} produced ${formatMoney(topCategory.value)} in sales. Use this category as an anchor for bundles or add-on offers.`,
      severity: "positive",
    });
  }

  if (peakHour) {
    insights.push({
      title: `${peakHour.label} is the peak sales window`,
      detail: `The strongest sales hour generated ${formatMoney(peakHour.revenue)}. Match staffing and prep levels to this window so the business captures demand smoothly.`,
      severity: "neutral",
    });
  }

  if (report.kpis.netProfit < 0) {
    insights.push({
      title: "Expenses are higher than gross profit",
      detail: `This period shows an estimated net result of ${formatMoney(report.kpis.netProfit)}. Review labor, rent allocation, and purchasing costs before increasing spend.`,
      severity: "warning",
    });
  } else {
    insights.push({
      title: "The report period is profitable",
      detail: `Estimated net profit is ${formatMoney(report.kpis.netProfit)} with a gross margin of ${report.kpis.grossMarginPercent.toFixed(1)}%.`,
      severity: "positive",
    });
  }

  if (lowStockCount > 0) {
    insights.push({
      title: `${lowStockCount} item${lowStockCount === 1 ? "" : "s"} need reorder review`,
      detail: "Low-stock items include products at or below their reorder point. Restocking these first can prevent missed sales.",
      severity: "warning",
    });
  }

  if (slowMovingCount > 0) {
    insights.push({
      title: `${slowMovingCount} item${slowMovingCount === 1 ? "" : "s"} may be slow-moving`,
      detail: "Items with several days since last sale should be considered for bundles, discounts, or reduced future purchasing.",
      severity: "warning",
    });
  }

  return insights;
}
