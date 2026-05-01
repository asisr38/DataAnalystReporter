import type { ReactNode } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Sparkles, Store, X } from "lucide-react";
import type { BusinessDataset, ReportPeriod } from "../../types";
import { cn } from "../../lib/cn";

const periods: { value: ReportPeriod; label: string; short: string }[] = [
  { value: "daily", label: "Day", short: "D" },
  { value: "weekly", label: "Week", short: "W" },
  { value: "monthly", label: "Month", short: "M" },
  { value: "yearly", label: "Year", short: "Y" },
];

type SidebarProps = {
  businesses: BusinessDataset[];
  selected: BusinessDataset;
  period: ReportPeriod;
  onBusinessChange: (id: BusinessDataset["id"]) => void;
  onPeriodChange: (period: ReportPeriod) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  action?: ReactNode;
};

export function Sidebar({
  businesses,
  selected,
  period,
  onBusinessChange,
  onPeriodChange,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  action,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={onCloseMobile}
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        aria-label="Report controls"
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex flex-col gap-5 border-r border-line bg-app/95 p-5 backdrop-blur-xl transition-all duration-300 ease-out",
          "lg:sticky lg:top-[57px] lg:z-10 lg:m-4 lg:h-[calc(100vh-89px)] lg:rounded-2xl lg:border lg:bg-surface lg:p-4 lg:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)]",
          collapsed ? "lg:w-[76px]" : "lg:w-[280px]",
          "w-[280px]",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex items-center justify-between lg:hidden">
          <span className="text-xs font-semibold uppercase tracking-wider text-fg-subtle">Menu</span>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close menu"
            className="grid h-8 w-8 place-items-center rounded-lg text-fg-muted transition hover:bg-surface-hover hover:text-fg"
          >
            <X size={16} />
          </button>
        </div>

        <Section icon={<Store size={14} aria-hidden="true" />} label="Business" collapsed={collapsed}>
          {collapsed ? (
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-surface ring-1 ring-line text-fg" title={selected.name}>
              <span className="text-xs font-semibold">{selected.name.charAt(0)}</span>
            </div>
          ) : (
            <div className="relative">
              <select
                id="business-select"
                value={selected.id}
                onChange={(e) => onBusinessChange(e.target.value as BusinessDataset["id"])}
                className="w-full appearance-none rounded-xl border border-line bg-surface px-3 py-2.5 text-sm text-fg outline-none transition focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-500/30"
              >
                {businesses.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-fg-subtle">
                ▾
              </span>
            </div>
          )}
        </Section>

        <Section icon={<CalendarDays size={14} aria-hidden="true" />} label="Period" collapsed={collapsed}>
          <div
            role="group"
            aria-label="Report period"
            className={cn(
              "rounded-xl bg-surface p-1 ring-1 ring-line",
              collapsed ? "grid grid-cols-1 gap-1" : "grid grid-cols-4 gap-1",
            )}
          >
            {periods.map((option) => {
              const active = period === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onPeriodChange(option.value)}
                  title={option.label}
                  className={
                    active
                      ? "rounded-lg bg-gradient-to-b from-brand-from to-brand-to px-2 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-900/30"
                      : "rounded-lg px-2 py-1.5 text-xs font-medium text-fg-muted transition hover:bg-surface-hover hover:text-fg"
                  }
                >
                  {collapsed ? option.short : option.label}
                </button>
              );
            })}
          </div>
        </Section>

        {!collapsed && (
          <section className="rounded-xl border border-line bg-gradient-to-br from-indigo-500/10 via-violet-500/5 to-transparent p-4">
            <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-500 dark:text-indigo-300">
              <Sparkles size={12} aria-hidden="true" />
              About
            </div>
            <h2 className="mb-1 text-sm font-semibold text-fg">{selected.name}</h2>
            <p className="text-xs leading-relaxed text-fg-muted">{selected.description}</p>
          </section>
        )}

        <div className="mt-auto flex flex-col gap-2">
          {action}
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden items-center justify-center gap-2 rounded-xl border border-line bg-surface px-2 py-2 text-xs font-medium text-fg-muted transition hover:bg-surface-hover hover:text-fg lg:inline-flex"
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

function Section({
  icon,
  label,
  collapsed,
  children,
}: {
  icon: ReactNode;
  label: string;
  collapsed: boolean;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2">
      {!collapsed && (
        <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-fg-subtle">
          {icon}
          {label}
        </span>
      )}
      {children}
    </section>
  );
}
