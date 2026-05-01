import expensesCsv from "../../sample-data/corner-market-april-2026/expenses.csv?raw";
import inventoryCsv from "../../sample-data/corner-market-april-2026/inventory_snapshot.csv?raw";
import salesCsv from "../../sample-data/corner-market-april-2026/sales_transactions.csv?raw";
import { buildDatasetFromCsvs, parseCsv } from "../features/upload/csvParser";

export const cornerMarketDataset = buildDatasetFromCsvs(
  "Corner Market",
  "Realistic April 2026 grocery and convenience store data from CSV sales, expenses, and inventory reports.",
  [parseCsv(salesCsv), parseCsv(expensesCsv), parseCsv(inventoryCsv)],
);
