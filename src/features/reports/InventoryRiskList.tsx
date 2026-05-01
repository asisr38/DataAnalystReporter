import { useMemo, useState } from "react";
import { AlertTriangle, PackageMinus, Search, ShieldCheck, Tag } from "lucide-react";
import type { InventoryRisk } from "../../lib/analytics";
import { cn } from "../../lib/cn";

type RiskFilter = "all" | InventoryRisk["severity"];

const filters: { value: RiskFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "low-stock", label: "Reorder" },
  { value: "slow-moving", label: "Promote" },
];

export function InventoryRiskList({ risks }: { risks: InventoryRisk[] }) {
  const [filter, setFilter] = useState<RiskFilter>("all");
  const [query, setQuery] = useState("");

  const lowStockCount = risks.filter((risk) => risk.severity === "low-stock").length;
  const slowMovingCount = risks.filter((risk) => risk.severity === "slow-moving").length;

  const filteredRisks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return risks.filter((risk) => {
      const matchesFilter = filter === "all" || risk.severity === filter;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        risk.itemName.toLowerCase().includes(normalizedQuery) ||
        risk.category.toLowerCase().includes(normalizedQuery) ||
        risk.reason.toLowerCase().includes(normalizedQuery);

      return matchesFilter && matchesQuery;
    });
  }, [filter, query, risks]);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface backdrop-blur-xl">
      <div className="border-b border-line p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-fg">Inventory Risks</h3>
            <p className="mt-1 text-xs text-fg-subtle">Items that may need reorder or promotion review.</p>
          </div>

          {risks.length > 0 && (
            <div className="grid grid-cols-3 gap-2 text-center sm:min-w-[220px]">
              <RiskStat label="Total" value={risks.length} tone="neutral" />
              <RiskStat label="Reorder" value={lowStockCount} tone="rose" />
              <RiskStat label="Promote" value={slowMovingCount} tone="amber" />
            </div>
          )}
        </div>
      </div>

      <div className="p-3">
        {risks.length === 0 ? (
          <div className="flex items-center gap-3 rounded-xl bg-emerald-500/10 px-4 py-3 ring-1 ring-emerald-400/20">
            <ShieldCheck size={18} className="text-emerald-300" aria-hidden="true" />
            <p className="text-sm text-emerald-100">All inventory looks healthy.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="relative min-w-0 flex-1">
                <Search
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle"
                  aria-hidden="true"
                />
                <span className="sr-only">Search inventory risks</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search item or category"
                  className="h-9 w-full rounded-xl border border-line bg-surface-strong pl-9 pr-3 text-sm text-fg outline-none transition placeholder:text-fg-subtle focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-500/30"
                />
              </label>

              <div className="grid grid-cols-3 gap-1 rounded-xl bg-surface-strong p-1 ring-1 ring-line sm:w-[240px]">
                {filters.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFilter(option.value)}
                    className={cn(
                      "rounded-lg px-2 py-1.5 text-xs font-semibold transition",
                      filter === option.value
                        ? "bg-gradient-to-b from-brand-from to-brand-to text-white shadow-md shadow-indigo-900/20"
                        : "text-fg-muted hover:bg-surface-hover hover:text-fg",
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredRisks.length === 0 ? (
              <div className="rounded-xl bg-surface-strong px-4 py-8 text-center text-sm text-fg-muted ring-1 ring-line">
                No inventory risks match the current filters.
              </div>
            ) : (
              <div className="flex max-h-[420px] flex-col gap-2 overflow-y-auto pr-1 scrollbar-thin">
                {filteredRisks.map((risk) => (
                  <RiskRow key={`${risk.itemId}-${risk.severity}`} risk={risk} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function RiskStat({ label, value, tone }: { label: string; value: number; tone: "neutral" | "rose" | "amber" }) {
  return (
    <div
      className={cn(
        "rounded-xl px-2 py-2 ring-1",
        tone === "rose" && "bg-rose-500/10 text-rose-700 ring-rose-400/20 dark:text-rose-200",
        tone === "amber" && "bg-amber-500/10 text-amber-700 ring-amber-400/20 dark:text-amber-200",
        tone === "neutral" && "bg-surface-strong text-fg ring-line",
      )}
    >
      <p className="text-[10px] font-semibold uppercase tracking-wider opacity-75">{label}</p>
      <strong className="mt-0.5 block text-lg leading-none tabular">{value}</strong>
    </div>
  );
}

function RiskBadge({ severity }: { severity: InventoryRisk["severity"] }) {
  const isLowStock = severity === "low-stock";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold",
        isLowStock
          ? "bg-rose-500/10 text-rose-700 ring-1 ring-rose-400/20 dark:text-rose-200"
          : "bg-amber-500/10 text-amber-700 ring-1 ring-amber-400/20 dark:text-amber-200",
      )}
    >
      {isLowStock ? <PackageMinus size={12} aria-hidden="true" /> : <Tag size={12} aria-hidden="true" />}
      {isLowStock ? "Reorder" : "Promote"}
    </span>
  );
}

function RiskRow({ risk }: { risk: InventoryRisk }) {
  const isLowStock = risk.severity === "low-stock";

  return (
    <article
      className={cn(
        "rounded-xl px-3 py-3 ring-1 transition hover:bg-surface-hover",
        isLowStock ? "bg-rose-500/10 ring-rose-400/20" : "bg-amber-500/10 ring-amber-400/20",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <strong className="block truncate text-sm font-semibold text-fg">{risk.itemName}</strong>
          <p className="mt-0.5 truncate text-xs text-fg-muted">{risk.category}</p>
        </div>
        <RiskBadge severity={risk.severity} />
      </div>
      <p className="mt-2 text-xs leading-relaxed text-fg-muted">{risk.reason}</p>
      <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-xs min-[420px]:gap-2">
        <MiniMetric label="Stock" value={risk.currentStock} />
        <MiniMetric label="Reorder" value={risk.reorderPoint} />
        <MiniMetric label="No sale" value={`${risk.daysSinceLastSale}d`} />
      </div>
    </article>
  );
}

function MiniMetric({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-lg bg-surface-strong px-2 py-1.5 ring-1 ring-line">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-fg-subtle">{label}</p>
      <strong className="block text-sm text-fg tabular">{value}</strong>
    </div>
  );
}
