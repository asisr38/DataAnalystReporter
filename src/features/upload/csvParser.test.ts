import { describe, expect, it } from "vitest";
import { buildDatasetFromCsvs, parseCsv } from "./csvParser";

describe("csvParser", () => {
  it("parses real-world POS, expense, and inventory CSV headers into a report dataset", () => {
    const transactions = parseCsv(`transaction_id,sold_at,item_sku,item_name,category,quantity,unit_price,unit_cost,payment_method
CM-1,2026-04-30 08:06:42,DAI-MILK-1GAL,Organic Whole Milk 1 gal,Dairy,9,5.49,3.42,card`);
    const expenses = parseCsv(`expense_id,paid_at,category,description,amount
EXP-1,2026-04-30,Wholesale Inventory,Month-end dairy and meat restock,2376.44`);
    const inventory = parseCsv(`item_sku,item_name,category,current_stock,reorder_point,days_since_last_sale
DAI-MILK-1GAL,Organic Whole Milk 1 gal,Dairy,22,28,0`);

    const dataset = buildDatasetFromCsvs("Corner Market", "Realistic sample data", [
      transactions,
      expenses,
      inventory,
    ]);

    expect(dataset.transactions[0]).toMatchObject({
      id: "CM-1",
      soldAt: "2026-04-30T08:06:42",
      itemId: "DAI-MILK-1GAL",
      itemName: "Organic Whole Milk 1 gal",
      category: "Dairy",
      quantity: 9,
      unitPrice: 5.49,
      unitCost: 3.42,
      paymentMethod: "card",
    });
    expect(dataset.expenses[0]).toMatchObject({
      id: "EXP-1",
      paidAt: "2026-04-30",
      category: "Wholesale Inventory",
      amount: 2376.44,
    });
    expect(dataset.inventory[0]).toMatchObject({
      itemId: "DAI-MILK-1GAL",
      currentStock: 22,
      reorderPoint: 28,
      daysSinceLastSale: 0,
    });
  });
});
