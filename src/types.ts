export type BusinessType = "cafe" | "grocery" | "restaurant" | (string & {});

export type ReportPeriod = "daily" | "weekly" | "monthly" | "yearly";

export type SaleTransaction = {
  id: string;
  soldAt: string;
  itemId: string;
  itemName: string;
  category: string;
  quantity: number;
  unitPrice: number;
  unitCost: number;
  paymentMethod: "cash" | "card" | "delivery-app" | "online";
};

export type ExpenseRecord = {
  id: string;
  paidAt: string;
  category: string;
  description: string;
  amount: number;
};

export type InventoryItem = {
  itemId: string;
  itemName: string;
  category: string;
  currentStock: number;
  reorderPoint: number;
  daysSinceLastSale: number;
};

export type BusinessDataset = {
  id: BusinessType;
  name: string;
  description: string;
  currency: "USD";
  transactions: SaleTransaction[];
  expenses: ExpenseRecord[];
  inventory: InventoryItem[];
};

export type InsightSeverity = "positive" | "warning" | "neutral";

export type BusinessInsight = {
  title: string;
  detail: string;
  severity: InsightSeverity;
};
