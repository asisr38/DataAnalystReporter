import { useRef, useState } from "react";
import { FileSpreadsheet, Upload, X } from "lucide-react";
import { buildDatasetFromCsvs, CSV_HEADERS, parseCsv } from "./csvParser";
import type { ParseResult } from "./csvParser";
import type { BusinessDataset } from "../../types";

type UploadDialogProps = {
  open: boolean;
  onClose: () => void;
  onCreate: (dataset: BusinessDataset) => void;
};

export function UploadDialog({ open, onClose, onCreate }: UploadDialogProps) {
  const [name, setName] = useState("My Business");
  const [description, setDescription] = useState("Uploaded data");
  const [parts, setParts] = useState<ParseResult[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    const next: ParseResult[] = [];
    const allErrors: string[] = [];
    for (const file of Array.from(files)) {
      const text = await file.text();
      const result = parseCsv(text);
      if (result.errors.length) allErrors.push(`${file.name}: ${result.errors.join("; ")}`);
      next.push(result);
    }
    setParts((prev) => [...prev, ...next]);
    setErrors(allErrors);
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setDragActive(false);
    handleFiles(event.dataTransfer.files);
  };

  const handleSubmit = () => {
    if (parts.length === 0) {
      setErrors(["Add at least one CSV file."]);
      return;
    }
    const dataset = buildDatasetFromCsvs(name, description, parts);
    if (dataset.transactions.length === 0) {
      setErrors(["No transactions parsed. A transactions CSV is required."]);
      return;
    }
    onCreate(dataset);
    setParts([]);
    setErrors([]);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Upload CSV"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-xl flex-col gap-5 overflow-y-auto scrollbar-thin rounded-2xl border border-line bg-app/95 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-fg">Upload business data</h2>
            <p className="mt-0.5 text-xs text-fg-subtle">Drop CSVs for transactions, expenses, or inventory.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-lg text-fg-subtle transition hover:bg-surface-hover hover:text-fg"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </header>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-fg-muted">
            Business name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-fg outline-none transition focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-500/30"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-fg-muted">
            Description
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-fg outline-none transition focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-500/30"
            />
          </label>
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed p-8 text-center transition ${
            dragActive
              ? "border-indigo-400 bg-indigo-500/10"
              : "border-line-strong bg-surface hover:border-indigo-400/50 hover:bg-indigo-500/[0.06]"
          }`}
        >
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-from to-brand-to text-white shadow-lg ring-1 ring-white/20">
            <Upload size={20} aria-hidden="true" />
          </div>
          <p className="text-sm font-medium text-fg">Drag CSV files here, or click to browse</p>
          <p className="text-xs text-fg-subtle">Multiple files supported. Sheet type auto-detected.</p>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,text/csv"
            multiple
            hidden
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        {parts.length > 0 && (
          <ul className="flex flex-col gap-1.5">
            {parts.map((part, i) => {
              const rows = part.transactions?.length ?? part.expenses?.length ?? part.inventory?.length ?? 0;
              return (
                <li
                  key={i}
                  className="flex items-center gap-3 rounded-lg bg-surface px-3 py-2 ring-1 ring-line"
                >
                  <FileSpreadsheet size={14} className="text-indigo-300" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
                    {part.sheet}
                  </span>
                  <span className="ml-auto text-xs tabular text-fg-muted">{rows} rows</span>
                </li>
              );
            })}
          </ul>
        )}

        <details className="rounded-lg bg-surface px-3 py-2 text-xs text-fg-muted ring-1 ring-line">
          <summary className="cursor-pointer font-medium text-fg">Expected columns</summary>
          <ul className="mt-2 space-y-1">
            <li>
              <span className="font-semibold text-indigo-200">transactions</span>: {CSV_HEADERS.transactions.join(", ")}
            </li>
            <li>
              <span className="font-semibold text-indigo-200">expenses</span>: {CSV_HEADERS.expenses.join(", ")}
            </li>
            <li>
              <span className="font-semibold text-indigo-200">inventory</span>: {CSV_HEADERS.inventory.join(", ")}
            </li>
          </ul>
        </details>

        {errors.length > 0 && (
          <div className="rounded-lg bg-rose-500/10 px-3 py-2 text-xs text-rose-200 ring-1 ring-rose-400/20" role="alert">
            {errors.map((err, i) => (
              <p key={i} className="mb-1 last:mb-0">{err}</p>
            ))}
          </div>
        )}

        <footer className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-fg transition hover:bg-surface-strong"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-brand-from to-brand-to px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-900/30 ring-1 ring-white/10 transition hover:from-indigo-500 hover:to-violet-600"
          >
            Create report
          </button>
        </footer>
      </div>
    </div>
  );
}
