import { useMemo, useState } from "react";
import { CheckCircle2, Info, Search, Sparkles, TriangleAlert } from "lucide-react";
import { cn } from "../../lib/cn";
import type { BusinessInsight, InsightSeverity } from "../../types";

type InsightFilter = "all" | InsightSeverity;

const tone: Record<InsightSeverity, { ring: string; bg: string; text: string; chip: string; Icon: typeof Info }> = {
  positive: {
    ring: "ring-emerald-400/20",
    bg: "bg-emerald-500/[0.06]",
    text: "text-emerald-300",
    chip: "bg-emerald-500/15 text-emerald-200 ring-emerald-400/20",
    Icon: CheckCircle2,
  },
  warning: {
    ring: "ring-amber-400/20",
    bg: "bg-amber-500/[0.06]",
    text: "text-amber-300",
    chip: "bg-amber-500/15 text-amber-200 ring-amber-400/20",
    Icon: TriangleAlert,
  },
  neutral: {
    ring: "ring-indigo-400/20",
    bg: "bg-indigo-500/[0.06]",
    text: "text-indigo-300",
    chip: "bg-indigo-500/15 text-indigo-200 ring-indigo-400/20",
    Icon: Info,
  },
};

const filters: { value: InsightFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "positive", label: "Wins" },
  { value: "warning", label: "Watch" },
  { value: "neutral", label: "Notes" },
];

export function InsightsPanel({ insights }: { insights: BusinessInsight[] }) {
  const [filter, setFilter] = useState<InsightFilter>("all");
  const [query, setQuery] = useState("");

  const counts = {
    positive: insights.filter((insight) => insight.severity === "positive").length,
    warning: insights.filter((insight) => insight.severity === "warning").length,
    neutral: insights.filter((insight) => insight.severity === "neutral").length,
  };

  const filteredInsights = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return insights.filter((insight) => {
      const matchesFilter = filter === "all" || insight.severity === filter;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        insight.title.toLowerCase().includes(normalizedQuery) ||
        insight.detail.toLowerCase().includes(normalizedQuery) ||
        insight.severity.toLowerCase().includes(normalizedQuery);

      return matchesFilter && matchesQuery;
    });
  }, [filter, insights, query]);

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-surface backdrop-blur-xl">
      <div className="border-b border-line p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-fg">
              <Sparkles size={14} className="text-indigo-300" aria-hidden="true" />
              Analyst Recommendations
            </h3>
            <p className="mt-1 text-xs text-fg-subtle">Plain-English actions based on detected patterns.</p>
          </div>

          {insights.length > 0 && (
            <div className="grid grid-cols-4 gap-2 text-center sm:min-w-[280px]">
              <InsightStat label="Total" value={insights.length} severity="neutral" />
              <InsightStat label="Wins" value={counts.positive} severity="positive" />
              <InsightStat label="Watch" value={counts.warning} severity="warning" />
              <InsightStat label="Notes" value={counts.neutral} severity="neutral" />
            </div>
          )}
        </div>
      </div>

      <div className="p-3">
        {insights.length === 0 ? (
          <div className="rounded-xl bg-surface-strong px-4 py-8 text-center text-sm text-fg-muted ring-1 ring-line">
            No recommendations generated for this report.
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
                <span className="sr-only">Search recommendations</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search recommendations"
                  className="h-9 w-full rounded-xl border border-line bg-surface-strong pl-9 pr-3 text-sm text-fg outline-none transition placeholder:text-fg-subtle focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-500/30"
                />
              </label>

              <div className="grid grid-cols-4 gap-1 rounded-xl bg-surface-strong p-1 ring-1 ring-line sm:w-[300px]">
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

            {filteredInsights.length === 0 ? (
              <div className="rounded-xl bg-surface-strong px-4 py-8 text-center text-sm text-fg-muted ring-1 ring-line">
                No recommendations match the current filters.
              </div>
            ) : (
              <div className="max-h-[360px] overflow-auto rounded-xl ring-1 ring-line scrollbar-thin">
                <div className="divide-y divide-line">
                  {filteredInsights.map((insight) => (
                    <InsightRow key={insight.title} insight={insight} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function InsightStat({ label, value, severity }: { label: string; value: number; severity: InsightSeverity }) {
  const t = tone[severity];

  return (
    <div className={cn("rounded-xl px-2 py-2 ring-1", t.bg, t.ring)}>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-fg-subtle">{label}</p>
      <strong className="mt-0.5 block text-lg leading-none text-fg tabular">{value}</strong>
    </div>
  );
}

function InsightBadge({ severity }: { severity: InsightSeverity }) {
  const t = tone[severity];

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ring-1",
        t.chip,
      )}
    >
      <t.Icon size={11} aria-hidden="true" />
      {severity}
    </span>
  );
}

function InsightRow({ insight }: { insight: BusinessInsight }) {
  const t = tone[insight.severity];

  return (
    <article className={cn("grid gap-2 px-4 py-3 transition hover:bg-surface-hover", t.bg)}>
      <div className="flex flex-col gap-2 min-[560px]:flex-row min-[560px]:items-start min-[560px]:justify-between">
        <h4 className="text-sm font-semibold leading-snug text-fg">{insight.title}</h4>
        <InsightBadge severity={insight.severity} />
      </div>
      <p className="text-xs leading-relaxed text-fg-muted">{insight.detail}</p>
    </article>
  );
}
