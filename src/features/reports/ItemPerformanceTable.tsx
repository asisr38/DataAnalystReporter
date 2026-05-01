import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Search, Trophy } from "lucide-react";
import { formatMoney } from "../../lib/analytics";
import type { ItemPerformance } from "../../lib/analytics";
import { cn } from "../../lib/cn";

type ItemMode = "top" | "slow";

const modes: { value: ItemMode; label: string }[] = [
  { value: "top", label: "Top Sellers" },
  { value: "slow", label: "Needs Attention" },
];

type ItemPerformanceTableProps = {
  topItems: ItemPerformance[];
  slowItems: ItemPerformance[];
};

export function ItemPerformanceTable({ topItems, slowItems }: ItemPerformanceTableProps) {
  const [mode, setMode] = useState<ItemMode>("top");
  const [query, setQuery] = useState("");
  const activeItems = mode === "top" ? topItems : slowItems;
  const maxRevenue = Math.max(...activeItems.map((item) => item.revenue), 1);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return activeItems.filter((item) => {
      if (!normalizedQuery) return true;
      return (
        item.itemName.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeItems, query]);

  const totalRevenue = activeItems.reduce((sum, item) => sum + item.revenue, 0);
  const totalUnits = activeItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface backdrop-blur-xl">
      <div className="border-b border-line p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-fg">
              <Trophy size={14} className="text-indigo-300" aria-hidden="true" />
              Item Performance
            </h3>
            <p className="mt-1 text-xs text-fg-subtle">
              Ranked product movement with revenue, units, and margin signals.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center sm:min-w-[180px]">
            <ItemStat label="Revenue" value={formatMoney(totalRevenue)} />
            <ItemStat label="Units" value={totalUnits.toLocaleString()} />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="relative min-w-0 flex-1">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle"
              aria-hidden="true"
            />
            <span className="sr-only">Search item performance</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search item or category"
              className="h-9 w-full rounded-xl border border-line bg-surface-strong pl-9 pr-3 text-sm text-fg outline-none transition placeholder:text-fg-subtle focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-500/30"
            />
          </label>

          <div className="grid grid-cols-2 gap-1 rounded-xl bg-surface-strong p-1 ring-1 ring-line sm:w-[260px]">
            {modes.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setMode(option.value)}
                className={cn(
                  "rounded-lg px-2 py-1.5 text-xs font-semibold transition",
                  mode === option.value
                    ? "bg-gradient-to-b from-brand-from to-brand-to text-white shadow-md shadow-indigo-900/20"
                    : "text-fg-muted hover:bg-surface-hover hover:text-fg",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-xl bg-surface-strong px-4 py-8 text-center text-sm text-fg-muted ring-1 ring-line">
            No items match the current search.
          </div>
        ) : (
          <div className="max-h-[420px] overflow-auto pr-1 scrollbar-thin">
            <div className="grid gap-3">
              {filteredItems.map((item, index) => (
                <ItemPerformanceCard
                  key={`${mode}-${item.itemId}`}
                  item={item}
                  rank={index + 1}
                  maxRevenue={maxRevenue}
                  mode={mode}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ItemStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-strong px-2 py-2 ring-1 ring-line">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-fg-subtle">{label}</p>
      <strong className="mt-0.5 block text-sm leading-none text-fg tabular">{value}</strong>
    </div>
  );
}

function ItemPerformanceCard({
  item,
  rank,
  maxRevenue,
  mode,
}: {
  item: ItemPerformance;
  rank: number;
  maxRevenue: number;
  mode: ItemMode;
}) {
  const width = `${Math.max(6, (item.revenue / maxRevenue) * 100)}%`;
  const isTop = mode === "top";
  const Icon = isTop ? ArrowUpRight : ArrowDownRight;

  return (
    <article className="overflow-hidden rounded-xl bg-surface-strong ring-1 ring-line transition hover:bg-surface-hover hover:ring-line-strong">
      <div className="grid gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div
              className={cn(
                "grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold text-white shadow-lg ring-1 ring-white/20",
                isTop
                  ? "bg-gradient-to-br from-emerald-400 to-teal-600"
                  : "bg-gradient-to-br from-amber-400 to-rose-500",
              )}
            >
              {rank}
            </div>
            <div className="min-w-0">
              <h4 className="truncate text-sm font-semibold text-fg" title={item.itemName}>
                {item.itemName}
              </h4>
              <p className="mt-0.5 text-xs text-fg-muted">{item.category}</p>
            </div>
          </div>

          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ring-1",
              isTop
                ? "bg-emerald-500/10 text-emerald-700 ring-emerald-400/20 dark:text-emerald-200"
                : "bg-amber-500/10 text-amber-700 ring-amber-400/20 dark:text-amber-200",
            )}
          >
            <Icon size={12} aria-hidden="true" />
            {isTop ? "Momentum" : "Review"}
          </span>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-fg-muted">Revenue contribution</span>
            <strong className="text-fg tabular">{formatMoney(item.revenue)}</strong>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-surface ring-1 ring-line">
            <div
              className={cn(
                "h-full rounded-full",
                isTop
                  ? "bg-gradient-to-r from-emerald-400 to-sky-400"
                  : "bg-gradient-to-r from-amber-400 to-rose-400",
              )}
              style={{ width }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <MiniMetric label="Units" value={item.quantity.toLocaleString()} />
          <MiniMetric label="Margin" value={`${item.marginPercent.toFixed(1)}%`} />
          <MiniMetric label="Profit" value={formatMoney(item.grossProfit)} />
        </div>
      </div>
    </article>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-surface px-2 py-1.5 ring-1 ring-line">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-fg-subtle">{label}</p>
      <strong className="block text-xs text-fg tabular">{value}</strong>
    </div>
  );
}
