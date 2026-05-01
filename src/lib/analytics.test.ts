import { describe, expect, it } from "vitest";
import { businesses } from "../fixtures/dummyBusinesses";
import { buildBusinessReport, calculateKpis, filterTransactions, getInventoryRisks } from "./analytics";

describe("analytics", () => {
  it("calculates revenue, expenses, and profit from transactions", () => {
    const kpis = calculateKpis(
      [
        {
          id: "sale-1",
          soldAt: "2026-04-14T09:00:00",
          itemId: "coffee",
          itemName: "Coffee",
          category: "Drinks",
          quantity: 10,
          unitPrice: 5,
          unitCost: 2,
          paymentMethod: "card",
        },
      ],
      [{ id: "expense-1", paidAt: "2026-04-14", category: "Rent", description: "Daily rent", amount: 12 }],
    );

    expect(kpis.revenue).toBe(50);
    expect(kpis.grossProfit).toBe(30);
    expect(kpis.netProfit).toBe(18);
    expect(kpis.averageOrderValue).toBe(50);
    expect(kpis.grossMarginPercent).toBe(60);
  });

  it("filters weekly transactions from the latest transaction date", () => {
    const grocery = businesses.find((business) => business.id === "grocery");
    if (!grocery) throw new Error("Expected grocery dataset");

    const weeklyTransactions = filterTransactions(grocery.transactions, "weekly");

    expect(weeklyTransactions).toHaveLength(7);
    expect(weeklyTransactions[0].id).toBe("grocery-009");
    expect(weeklyTransactions.at(-1)?.id).toBe("grocery-015");
  });

  it("detects low-stock and slow-moving inventory risks", () => {
    const risks = getInventoryRisks([
      { itemId: "milk", itemName: "Milk", category: "Dairy", currentStock: 2, reorderPoint: 5, daysSinceLastSale: 0 },
      { itemId: "jam", itemName: "Jam", category: "Pantry", currentStock: 20, reorderPoint: 5, daysSinceLastSale: 7 },
    ]);

    expect(risks).toHaveLength(2);
    expect(risks.map((risk) => risk.severity)).toEqual(["low-stock", "slow-moving"]);
  });

  it("builds a complete business report with insights", () => {
    const cafe = businesses.find((business) => business.id === "cafe");
    if (!cafe) throw new Error("Expected cafe dataset");

    const report = buildBusinessReport(cafe, "monthly");

    expect(report.kpis.revenue).toBeGreaterThan(0);
    expect(report.topItems.length).toBeGreaterThan(0);
    expect(report.revenueTrend.length).toBeGreaterThan(0);
    expect(report.insights.length).toBeGreaterThanOrEqual(5);
  });
});
