import Papa from "papaparse";
import type {
  BusinessDataset,
  ExpenseRecord,
  InventoryItem,
  SaleTransaction,
} from "../../types";

export type ParsedSheet = "transactions" | "expenses" | "inventory";

export type ParseResult = {
  sheet: ParsedSheet;
  transactions?: SaleTransaction[];
  expenses?: ExpenseRecord[];
  inventory?: InventoryItem[];
  errors: string[];
};

const transactionHeaders = [
  "soldAt",
  "itemId",
  "itemName",
  "category",
  "quantity",
  "unitPrice",
  "unitCost",
  "paymentMethod",
] as const;

const expenseHeaders = ["paidAt", "category", "description", "amount"] as const;

const inventoryHeaders = [
  "itemId",
  "itemName",
  "category",
  "currentStock",
  "reorderPoint",
  "daysSinceLastSale",
] as const;

const headerAliases: Record<string, string> = {
  business_date: "businessDate",
  current_stock: "currentStock",
  days_since_last_sale: "daysSinceLastSale",
  expense_id: "id",
  item_name: "itemName",
  item_sku: "itemId",
  paid_at: "paidAt",
  payment_method: "paymentMethod",
  reorder_point: "reorderPoint",
  sold_at: "soldAt",
  transaction_id: "id",
  unit_cost: "unitCost",
  unit_price: "unitPrice",
};

function detectSheet(headers: string[]): ParsedSheet | null {
  const set = new Set(headers);
  if (transactionHeaders.every((h) => set.has(h))) return "transactions";
  if (expenseHeaders.every((h) => set.has(h))) return "expenses";
  if (inventoryHeaders.every((h) => set.has(h))) return "inventory";
  return null;
}

function num(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function str(value: unknown): string {
  return value == null ? "" : String(value).trim();
}

function normalizeHeader(header: string): string {
  const trimmed = header.trim();
  return headerAliases[trimmed] ?? trimmed;
}

function normalizeDateTime(value: unknown): string {
  const raw = str(value);
  if (!raw) return "";
  return raw.includes(" ") ? raw.replace(" ", "T") : raw;
}

export function parseCsv(text: string): ParseResult {
  const result = Papa.parse<Record<string, string>>(text, {
    header: true,
    skipEmptyLines: true,
    transformHeader: normalizeHeader,
  });

  const errors = result.errors.map((e) => `${e.type}: ${e.message} (row ${e.row ?? "?"})`);
  const headers = result.meta.fields ?? [];
  const sheet = detectSheet(headers);

  if (!sheet) {
    return {
      sheet: "transactions",
      errors: [
        ...errors,
        `Unrecognized columns. Expected one of: transactions [${transactionHeaders.join(", ")}], expenses [${expenseHeaders.join(", ")}], inventory [${inventoryHeaders.join(", ")}].`,
      ],
    };
  }

  const rows = result.data;

  if (sheet === "transactions") {
    const transactions: SaleTransaction[] = rows.map((row, index) => ({
      id: str(row.id) || `txn-${index + 1}`,
      soldAt: normalizeDateTime(row.soldAt),
      itemId: str(row.itemId),
      itemName: str(row.itemName),
      category: str(row.category),
      quantity: num(row.quantity),
      unitPrice: num(row.unitPrice),
      unitCost: num(row.unitCost),
      paymentMethod: (str(row.paymentMethod) || "card") as SaleTransaction["paymentMethod"],
    }));
    return { sheet, transactions, errors };
  }

  if (sheet === "expenses") {
    const expenses: ExpenseRecord[] = rows.map((row, index) => ({
      id: str(row.id) || `exp-${index + 1}`,
      paidAt: str(row.paidAt),
      category: str(row.category),
      description: str(row.description),
      amount: num(row.amount),
    }));
    return { sheet, expenses, errors };
  }

  const inventory: InventoryItem[] = rows.map((row) => ({
    itemId: str(row.itemId),
    itemName: str(row.itemName),
    category: str(row.category),
    currentStock: num(row.currentStock),
    reorderPoint: num(row.reorderPoint),
    daysSinceLastSale: num(row.daysSinceLastSale),
  }));
  return { sheet, inventory, errors };
}

export function buildDatasetFromCsvs(
  name: string,
  description: string,
  parts: ParseResult[],
): BusinessDataset {
  const transactions = parts.flatMap((p) => p.transactions ?? []);
  const expenses = parts.flatMap((p) => p.expenses ?? []);
  const inventory = parts.flatMap((p) => p.inventory ?? []);
  const slug = `upload-${Date.now()}` as BusinessDataset["id"];
  return {
    id: slug,
    name,
    description,
    currency: "USD",
    transactions,
    expenses,
    inventory,
  };
}

export const CSV_HEADERS = {
  transactions: transactionHeaders,
  expenses: expenseHeaders,
  inventory: inventoryHeaders,
};
