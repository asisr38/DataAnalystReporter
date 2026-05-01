import { useEffect, useState } from "react";
import { Upload } from "lucide-react";
import { TopBar } from "./components/ui/TopBar";
import { downloadReportPdf } from "./features/export/exportReport";
import { ReportView } from "./features/reports/ReportView";
import { Sidebar } from "./features/reports/Sidebar";
import { UploadDialog } from "./features/upload/UploadDialog";
import { cornerMarketDataset } from "./fixtures/cornerMarketDataset";
import { businesses as seedBusinesses } from "./fixtures/dummyBusinesses";
import { buildBusinessReport } from "./lib/analytics";
import { useTheme } from "./lib/theme";
import type { BusinessDataset, ReportPeriod } from "./types";

function App() {
  const [businesses, setBusinesses] = useState<BusinessDataset[]>([
    cornerMarketDataset,
    ...seedBusinesses,
  ]);
  const [businessId, setBusinessId] = useState<BusinessDataset["id"]>(cornerMarketDataset.id);
  const [period, setPeriod] = useState<ReportPeriod>("monthly");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const { theme, toggle } = useTheme();

  const selected = businesses.find((b) => b.id === businessId) ?? businesses[0];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const handleCreate = (dataset: BusinessDataset) => {
    setBusinesses((prev) => [...prev, dataset]);
    setBusinessId(dataset.id);
  };

  const handleBusinessChange = (id: BusinessDataset["id"]) => {
    setBusinessId(id);
    setMobileOpen(false);
  };

  const handlePeriodChange = (next: ReportPeriod) => {
    setPeriod(next);
    setMobileOpen(false);
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      await downloadReportPdf(buildBusinessReport(selected, period));
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 -left-32 h-[480px] w-[480px] rounded-full bg-[var(--backdrop-1)] blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-[var(--backdrop-2)] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[340px] w-[340px] rounded-full bg-[var(--backdrop-3)] blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col">
        <TopBar
          theme={theme}
          onToggleTheme={toggle}
          onOpenMobile={() => setMobileOpen(true)}
          onExport={handleExport}
          exporting={exporting}
        />

        <div className="flex flex-1 lg:flex-row">
          <Sidebar
            businesses={businesses}
            selected={selected}
            period={period}
            onBusinessChange={handleBusinessChange}
            onPeriodChange={handlePeriodChange}
            collapsed={collapsed}
            onToggleCollapse={() => setCollapsed((prev) => !prev)}
            mobileOpen={mobileOpen}
            onCloseMobile={() => setMobileOpen(false)}
            action={
              <button
                type="button"
                onClick={() => {
                  setUploadOpen(true);
                  setMobileOpen(false);
                }}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-brand-from to-brand-to px-3 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/30 ring-1 ring-white/10 transition hover:from-indigo-500 hover:to-violet-600"
                title="Upload CSV"
              >
                <Upload size={14} aria-hidden="true" className="transition group-hover:-translate-y-0.5" />
                {!collapsed && <span>Upload CSV</span>}
              </button>
            }
          />

          <main className="min-w-0 flex-1 overflow-x-hidden p-4 lg:p-6">
            <ReportView business={selected} period={period} />
          </main>
        </div>
      </div>

      <UploadDialog open={uploadOpen} onClose={() => setUploadOpen(false)} onCreate={handleCreate} />
    </div>
  );
}

export default App;
