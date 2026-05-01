import { Moon, Sun } from "lucide-react";
import type { Theme } from "../../lib/theme";

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
  compact?: boolean;
};

export function ThemeToggle({ theme, onToggle, compact = false }: ThemeToggleProps) {
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={
        compact
          ? "grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface text-fg-muted transition hover:bg-surface-hover hover:text-fg"
          : "inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-xs font-medium text-fg-muted transition hover:bg-surface-hover hover:text-fg"
      }
    >
      {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
      {!compact && <span>{isDark ? "Light" : "Dark"}</span>}
    </button>
  );
}
