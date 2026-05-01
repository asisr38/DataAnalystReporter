import { Download, Menu } from "lucide-react";
import logoMark from "../../assets/brand/data-analyst-reporter-mark.svg";
import { ThemeToggle } from "./ThemeToggle";
import type { Theme } from "../../lib/theme";

type TopBarProps = {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenMobile: () => void;
  onExport: () => void;
  exporting: boolean;
};

export function TopBar({ theme, onToggleTheme, onOpenMobile, onExport, exporting }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-line bg-app/80 px-4 py-3 backdrop-blur-xl lg:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open menu"
          className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface text-fg-muted transition hover:bg-surface-hover hover:text-fg lg:hidden"
        >
          <Menu size={16} />
        </button>
        <div className="flex items-center gap-2.5">
          <img
            src={logoMark}
            alt=""
            className="h-9 w-9 rounded-xl shadow-lg shadow-indigo-900/20 ring-1 ring-white/20"
            aria-hidden="true"
          />
          <div className="hidden sm:block">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-fg-subtle">
              Small Business
            </p>
            <h1 className="text-sm font-semibold leading-tight text-fg">Data Analyst Reporter</h1>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onExport}
          disabled={exporting}
          className="inline-flex h-9 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-brand-from to-brand-to px-3 text-xs font-semibold text-white shadow-lg shadow-indigo-900/25 ring-1 ring-white/10 transition hover:from-indigo-500 hover:to-violet-600 disabled:cursor-wait disabled:opacity-60"
        >
          <Download size={14} aria-hidden="true" />
          <span className="hidden sm:inline">{exporting ? "Exporting..." : "Export PDF"}</span>
          <span className="sm:hidden">PDF</span>
        </button>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
