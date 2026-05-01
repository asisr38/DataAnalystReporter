import type { BusinessReport } from "../../lib/analytics";

export async function downloadReportPdf(report: BusinessReport) {
  const [{ pdf }, { ReportPdf }] = await Promise.all([
    import("@react-pdf/renderer"),
    import("./ReportPdf"),
  ]);
  const blob = await pdf(<ReportPdf report={report} />).toBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${report.business.name.replace(/\s+/g, "-").toLowerCase()}-${report.period}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
