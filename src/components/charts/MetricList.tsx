import { formatMoney } from "../../lib/analytics";
import { chartColors } from "./colors";

type MetricListProps = {
  items: { name: string; value: number }[];
};

export function MetricList({ items }: MetricListProps) {
  return (
    <ul className="flex flex-col gap-1.5" aria-label="Category sales values">
      {items.map((item, index) => (
        <li
          key={item.name}
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition hover:bg-surface-hover"
        >
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ background: chartColors[index % chartColors.length] }}
            aria-hidden="true"
          />
          <p className="flex-1 truncate text-xs text-fg">{item.name}</p>
          <strong className="text-xs font-semibold tabular text-fg">{formatMoney(item.value)}</strong>
        </li>
      ))}
    </ul>
  );
}
