import type { ReactNode } from "react";

type ChartPanelProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function ChartPanel({ title, subtitle, children }: ChartPanelProps) {
  return (
    <section className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-5 backdrop-blur-xl transition hover:border-line-strong hover:bg-surface-strong">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="mb-4 flex items-baseline justify-between">
        <h3 className="text-sm font-semibold tracking-tight text-fg">{title}</h3>
        {subtitle && <span className="text-xs text-fg-subtle">{subtitle}</span>}
      </div>
      {children}
    </section>
  );
}
