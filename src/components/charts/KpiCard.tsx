import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

type KpiStatus = "good" | "bad" | "neutral";

type KpiCardProps = {
  icon: ReactNode;
  label: string;
  value: string;
  status?: KpiStatus;
  delta?: number;
  deltaSuffix?: string;
  invertDelta?: boolean;
};

const statusRing: Record<KpiStatus, string> = {
  good: "from-emerald-500/20 via-emerald-500/0 to-transparent",
  bad: "from-rose-500/20 via-rose-500/0 to-transparent",
  neutral: "from-indigo-500/15 via-indigo-500/0 to-transparent",
};

const iconBg: Record<KpiStatus, string> = {
  good: "bg-gradient-to-br from-emerald-400 to-emerald-600",
  bad: "bg-gradient-to-br from-rose-400 to-rose-600",
  neutral: "bg-gradient-to-br from-indigo-400 to-violet-600",
};

export function KpiCard({
  icon,
  label,
  value,
  status = "neutral",
  delta,
  deltaSuffix = "%",
  invertDelta = false,
}: KpiCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-line bg-surface p-2.5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-strong">
      <div
        className={`pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br ${statusRing[status]} blur-2xl`}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div
          className={`grid h-7 w-7 place-items-center rounded-lg text-white shadow-lg ring-1 ring-white/20 ${iconBg[status]}`}
          aria-hidden="true"
        >
          {icon}
        </div>
        {delta !== undefined && <DeltaBadge value={delta} suffix={deltaSuffix} invert={invertDelta} />}
      </div>
      <div className="relative mt-2">
        <p className="text-[10px] font-medium uppercase tracking-wider text-fg-subtle">{label}</p>
        <strong className="mt-0.5 block text-lg font-semibold tabular tracking-tight text-fg">
          {value}
        </strong>
      </div>
    </article>
  );
}

function DeltaBadge({ value, suffix, invert }: { value: number; suffix: string; invert: boolean }) {
  const rounded = Math.round(value * 10) / 10;
  const isFlat = Math.abs(rounded) < 0.1;
  const isUp = rounded > 0;
  const positive = invert ? !isUp : isUp;
  const Icon = isFlat ? Minus : isUp ? ArrowUpRight : ArrowDownRight;
  const sign = isUp ? "+" : "";
  const tone = isFlat
    ? "bg-white/10 text-fg-muted ring-line"
    : positive
      ? "bg-emerald-500/15 text-emerald-300 ring-emerald-400/20"
      : "bg-rose-500/15 text-rose-300 ring-rose-400/20";
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ring-1 tabular ${tone}`}
      aria-label={`${rounded}${suffix} vs prior period`}
    >
      <Icon size={10} aria-hidden="true" />
      {sign}
      {rounded}
      {suffix}
    </span>
  );
}
