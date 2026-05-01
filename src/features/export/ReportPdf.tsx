import {
  Defs,
  Document,
  G,
  Line,
  LinearGradient,
  Page,
  Path,
  Polyline,
  Rect,
  StyleSheet,
  Stop,
  Svg,
  Text,
  View,
} from "@react-pdf/renderer";
import { formatMoney } from "../../lib/analytics";
import type {
  BusinessReport,
  InventoryRisk,
  ItemPerformance,
  KpiDelta,
  KpiSummary,
  TimeMetric,
  NamedMetric,
} from "../../lib/analytics";
import type { BusinessInsight, InsightSeverity } from "../../types";

const palette = {
  brand: "#6366F1",
  brandDark: "#4338CA",
  brandLight: "#A5B4FC",
  violet: "#7C3AED",
  ink900: "#0B0F1A",
  ink700: "#1E293B",
  ink500: "#475569",
  ink400: "#64748B",
  ink300: "#94A3B8",
  ink100: "#E2E8F0",
  ink50: "#F1F5F9",
  surface: "#F8FAFC",
  white: "#FFFFFF",
  emerald: "#10B981",
  emeraldSoft: "#D1FAE5",
  rose: "#E11D48",
  roseSoft: "#FFE4E6",
  amber: "#F59E0B",
  amberSoft: "#FEF3C7",
  indigoSoft: "#EEF2FF",
};

const PAGE_PADDING_X = 36;

const styles = StyleSheet.create({
  page: {
    paddingTop: 0,
    paddingBottom: 52,
    fontSize: 8.7,
    fontFamily: "Helvetica",
    color: palette.ink900,
    backgroundColor: palette.white,
  },

  hero: {
    backgroundColor: palette.brand,
    paddingTop: 14,
    paddingBottom: 13,
    paddingHorizontal: PAGE_PADDING_X,
    color: palette.white,
  },
  heroRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  brandMark: {
    width: 24,
    height: 24,
    borderRadius: 7,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    fontSize: 11,
    fontWeight: 700,
    color: palette.white,
  },
  brandName: { fontSize: 9, fontWeight: 700, letterSpacing: 1.1, color: palette.white },
  brandTag: { fontSize: 6.8, color: "rgba(255,255,255,0.72)", letterSpacing: 0.8, marginTop: 1 },
  periodChip: {
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 7,
    fontWeight: 700,
    letterSpacing: 1,
    color: palette.white,
    textTransform: "uppercase",
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: palette.white,
    marginTop: 10,
    letterSpacing: -0.4,
  },
  heroDesc: { fontSize: 8.5, color: "rgba(255,255,255,0.8)", marginTop: 4, maxWidth: 420 },
  heroMeta: { flexDirection: "row", marginTop: 10, gap: 14 },
  heroMetaItem: { flexDirection: "column" },
  heroMetaLabel: { fontSize: 7, letterSpacing: 1, color: "rgba(255,255,255,0.6)", textTransform: "uppercase" },
  heroMetaValue: { fontSize: 9, fontWeight: 700, color: palette.white, marginTop: 1.5 },

  body: { paddingHorizontal: PAGE_PADDING_X, paddingTop: 12 },

  sectionHeader: { flexDirection: "row", alignItems: "center", marginBottom: 6, gap: 7 },
  sectionAccent: { width: 3, height: 10, backgroundColor: palette.brand, borderRadius: 2 },
  sectionTitle: { fontSize: 10, fontWeight: 700, color: palette.ink900, letterSpacing: -0.15 },
  sectionHint: { fontSize: 8, color: palette.ink400, marginLeft: "auto" },

  section: { marginBottom: 10 },

  kpiGrid: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: -4 },
  kpi: {
    width: "16.666%",
    paddingHorizontal: 3,
    paddingVertical: 3,
  },
  kpiInner: {
    backgroundColor: palette.white,
    border: `1pt solid ${palette.ink100}`,
    borderRadius: 7,
    padding: 7,
    minHeight: 50,
    position: "relative",
  },
  kpiAccent: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 2.5,
    height: "100%",
    backgroundColor: palette.brand,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  kpiLabel: {
    fontSize: 6,
    color: palette.ink400,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    fontWeight: 700,
  },
  kpiValue: { fontSize: 11.5, fontWeight: 700, color: palette.ink900, marginTop: 3, letterSpacing: -0.2 },
  kpiDeltaRow: { flexDirection: "row", alignItems: "center", marginTop: 3, gap: 3 },
  kpiDeltaPill: {
    paddingHorizontal: 4,
    paddingVertical: 1.2,
    borderRadius: 999,
    fontSize: 6,
    fontWeight: 700,
  },
  kpiDeltaLabel: { fontSize: 6, color: palette.ink400 },

  trendCard: {
    backgroundColor: palette.white,
    border: `1pt solid ${palette.ink100}`,
    borderRadius: 8,
    padding: 9,
  },
  trendHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  trendLabel: { fontSize: 7, color: palette.ink400, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.7 },
  trendTotal: { fontSize: 12, fontWeight: 700, color: palette.ink900, letterSpacing: -0.2 },

  catRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 2 },
  catBarTrack: { height: 5, backgroundColor: palette.ink50, borderRadius: 3, marginTop: 2 },
  catBarFill: { height: 5, borderRadius: 3 },
  catName: { fontSize: 7.7, color: palette.ink700, fontWeight: 600 },
  catValue: { fontSize: 7.7, fontWeight: 700, color: palette.ink900 },

  twoCol: { flexDirection: "row", gap: 12, marginBottom: 2 },
  col: { flex: 1 },

  table: {
    backgroundColor: palette.white,
    border: `1pt solid ${palette.ink100}`,
    borderRadius: 8,
    overflow: "hidden",
  },
  tableHead: {
    flexDirection: "row",
    backgroundColor: palette.surface,
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderBottom: `1pt solid ${palette.ink100}`,
  },
  th: {
    fontSize: 6.5,
    fontWeight: 700,
    color: palette.ink400,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderBottom: `1pt solid ${palette.ink50}`,
    alignItems: "center",
  },
  tableRowAlt: { backgroundColor: "#FBFCFE" },
  td: { fontSize: 7.8, color: palette.ink700 },
  tdPrimary: { fontSize: 7.8, fontWeight: 700, color: palette.ink900 },

  riskItem: {
    flexDirection: "row",
    gap: 8,
    padding: 6,
    borderRadius: 6,
    marginBottom: 4,
  },
  riskDot: { width: 6, height: 6, borderRadius: 3, marginTop: 4 },
  riskName: { fontSize: 7.8, fontWeight: 700, color: palette.ink900 },
  riskReason: { fontSize: 7.2, color: palette.ink500, marginTop: 1.2, lineHeight: 1.25 },
  riskBadge: {
    fontSize: 6.5,
    fontWeight: 700,
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    borderRadius: 999,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },

  insight: {
    padding: 7,
    borderRadius: 7,
    marginBottom: 5,
    borderLeft: `2.5pt solid ${palette.brand}`,
    backgroundColor: palette.surface,
  },
  insightHead: { flexDirection: "row", alignItems: "center", marginBottom: 2, gap: 6 },
  insightTitle: { fontSize: 8.5, fontWeight: 700, color: palette.ink900, flex: 1 },
  insightChip: {
    fontSize: 6.5,
    fontWeight: 700,
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    borderRadius: 999,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  insightDetail: { fontSize: 7.6, color: palette.ink500, lineHeight: 1.28 },

  footer: {
    position: "absolute",
    bottom: 20,
    left: PAGE_PADDING_X,
    right: PAGE_PADDING_X,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 7,
    borderTop: `1pt solid ${palette.ink100}`,
    fontSize: 7,
    color: palette.ink400,
  },
});

const fmtSignedPct = (n: number) => {
  const r = Math.round(n * 10) / 10;
  return `${r > 0 ? "+" : ""}${r.toFixed(1)}%`;
};

const periodLabel = (p: BusinessReport["period"]) =>
  ({ daily: "Daily", weekly: "Weekly", monthly: "Monthly", yearly: "Yearly" })[p];

const severityTone: Record<
  InsightSeverity,
  { bg: string; fg: string; border: string }
> = {
  positive: { bg: palette.emeraldSoft, fg: "#065F46", border: palette.emerald },
  warning: { bg: palette.amberSoft, fg: "#92400E", border: palette.amber },
  neutral: { bg: palette.indigoSoft, fg: palette.brandDark, border: palette.brand },
};

export function ReportPdf({ report }: { report: BusinessReport }) {
  const { kpis, kpiDeltas } = report;
  const generatedAt = new Date().toLocaleString();
  const topInsights = report.insights.slice(0, 3);
  const additionalInsights = report.insights.slice(3);
  const topRisks = report.inventoryRisks.slice(0, 8);

  return (
    <Document
      title={`${report.business.name} - ${periodLabel(report.period)} Report`}
      author="Data Analyst Reporter"
      subject="Business performance report"
    >
      <Page size="A4" style={styles.page}>
        <Hero report={report} kpis={kpis} generatedAt={generatedAt} />

        <View style={styles.body}>
          <Section title="Key Metrics" hint={`vs prior ${periodLabel(report.period).toLowerCase()}`} wrap={false}>
            <KpiGrid kpis={kpis} deltas={kpiDeltas} />
          </Section>

          <View style={styles.twoCol} wrap={false}>
            {report.revenueTrend.length > 1 && (
              <View style={styles.col}>
                <Section title="Revenue Trend">
                  <RevenueTrendCard data={report.revenueTrend} total={kpis.revenue} width={246} height={104} />
                </Section>
              </View>
            )}

            {report.categorySales.length > 0 && (
              <View style={styles.col}>
                <Section title="Category Mix">
                  <CategoryBars data={report.categorySales} />
                </Section>
              </View>
            )}
          </View>

          <Section title="Top Recommendations" hint={`${topInsights.length} highlights`}>
            <View>
              {topInsights.map((insight) => (
                <InsightCard key={insight.title} insight={insight} />
              ))}
            </View>
          </Section>

          <Footer page={1} totalPages={2} generatedAt={generatedAt} business={report.business.name} />
        </View>
      </Page>

      <Page size="A4" style={styles.page}>
        <PageHeader title="Performance & Risks" subtitle={`${report.business.name} - ${periodLabel(report.period)}`} />

        <View style={styles.body}>
          <Section title="Top Items" hint={`${report.topItems.length} of ${report.topItems.length}`}>
            <ItemTable items={report.topItems} />
          </Section>

          <View style={styles.twoCol}>
            {topRisks.length > 0 && (
              <View style={styles.col}>
                <Section title="Inventory Risks" hint={`${topRisks.length} of ${report.inventoryRisks.length}`}>
                  <View>
                    {topRisks.map((risk) => (
                      <RiskRow key={`${risk.itemId}-${risk.severity}`} risk={risk} />
                    ))}
                  </View>
                </Section>
              </View>
            )}

            {additionalInsights.length > 0 && (
              <View style={styles.col}>
                <Section title="More Recommendations" hint={`${additionalInsights.length} more`}>
                  <View>
                    {additionalInsights.map((insight) => (
                      <InsightCard key={insight.title} insight={insight} />
                    ))}
                  </View>
                </Section>
              </View>
            )}
          </View>

          <Footer page={2} totalPages={2} generatedAt={generatedAt} business={report.business.name} />
        </View>
      </Page>
    </Document>
  );
}

function Hero({
  report,
  kpis,
  generatedAt,
}: {
  report: BusinessReport;
  kpis: KpiSummary;
  generatedAt: string;
}) {
  return (
    <View style={styles.hero} wrap={false}>
      <View style={styles.heroRow}>
        <View style={styles.brandRow}>
          <View style={styles.brandMark}>
            <Text>D</Text>
          </View>
          <View>
            <Text style={styles.brandName}>DATA ANALYST REPORTER</Text>
            <Text style={styles.brandTag}>SMALL BUSINESS INSIGHTS</Text>
          </View>
        </View>
        <Text style={styles.periodChip}>{periodLabel(report.period)} - Report</Text>
      </View>

      <Text style={styles.heroTitle}>{report.business.name}</Text>
      <Text style={styles.heroDesc}>{report.business.description}</Text>

      <View style={styles.heroMeta}>
        <View style={styles.heroMetaItem}>
          <Text style={styles.heroMetaLabel}>Revenue</Text>
          <Text style={styles.heroMetaValue}>{formatMoney(kpis.revenue)}</Text>
        </View>
        <View style={styles.heroMetaItem}>
          <Text style={styles.heroMetaLabel}>Net Profit</Text>
          <Text style={styles.heroMetaValue}>{formatMoney(kpis.netProfit)}</Text>
        </View>
        <View style={styles.heroMetaItem}>
          <Text style={styles.heroMetaLabel}>Margin</Text>
          <Text style={styles.heroMetaValue}>{kpis.grossMarginPercent.toFixed(1)}%</Text>
        </View>
        <View style={styles.heroMetaItem}>
          <Text style={styles.heroMetaLabel}>Generated</Text>
          <Text style={styles.heroMetaValue}>{generatedAt}</Text>
        </View>
      </View>
    </View>
  );
}

function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View
      style={{
        backgroundColor: palette.surface,
        paddingHorizontal: PAGE_PADDING_X,
        paddingVertical: 18,
        borderBottom: `1pt solid ${palette.ink100}`,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <View>
        <Text style={{ fontSize: 7, letterSpacing: 1, color: palette.ink400, textTransform: "uppercase" }}>
          {subtitle}
        </Text>
        <Text style={{ fontSize: 16, fontWeight: 700, color: palette.ink900, marginTop: 3, letterSpacing: -0.3 }}>
          {title}
        </Text>
      </View>
      <View style={[styles.brandMark, { backgroundColor: palette.brand }]}>
        <Text>D</Text>
      </View>
    </View>
  );
}

function Section({
  title,
  hint,
  children,
  wrap = true,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
  wrap?: boolean;
}) {
  return (
    <View style={styles.section} wrap={wrap}>
      <View style={styles.sectionHeader} minPresenceAhead={60}>
        <View style={styles.sectionAccent} />
        <Text style={styles.sectionTitle}>{title}</Text>
        {hint && <Text style={styles.sectionHint}>{hint}</Text>}
      </View>
      {children}
    </View>
  );
}

function KpiGrid({ kpis, deltas }: { kpis: KpiSummary; deltas: KpiDelta }) {
  const items: { label: string; value: string; delta: number; suffix?: string; invert?: boolean }[] = [
    { label: "Revenue", value: formatMoney(kpis.revenue), delta: deltas.revenue },
    { label: "Expenses", value: formatMoney(kpis.expenses), delta: deltas.expenses, invert: true },
    { label: "Net Profit", value: formatMoney(kpis.netProfit), delta: deltas.netProfit },
    { label: "Items Sold", value: kpis.itemsSold.toLocaleString(), delta: deltas.itemsSold },
    { label: "Avg. Order", value: formatMoney(kpis.averageOrderValue), delta: deltas.averageOrderValue },
    { label: "Gross Margin", value: `${kpis.grossMarginPercent.toFixed(1)}%`, delta: deltas.grossMarginPercent },
  ];

  return (
    <View style={styles.kpiGrid}>
      {items.map((item) => (
        <KpiCard key={item.label} {...item} />
      ))}
    </View>
  );
}

function KpiCard({
  label,
  value,
  delta,
  suffix = "%",
  invert = false,
}: {
  label: string;
  value: string;
  delta: number;
  suffix?: string;
  invert?: boolean;
}) {
  const rounded = Math.round(delta * 10) / 10;
  const isUp = rounded > 0;
  const isFlat = Math.abs(rounded) < 0.1;
  const positive = invert ? !isUp : isUp;
  const pillBg = isFlat ? palette.ink50 : positive ? palette.emeraldSoft : palette.roseSoft;
  const pillFg = isFlat ? palette.ink500 : positive ? "#065F46" : "#9F1239";
  const sign = isFlat ? "" : isUp ? "+" : "-";

  return (
    <View style={styles.kpi} wrap={false}>
      <View style={styles.kpiInner}>
        <View style={styles.kpiAccent} />
        <Text style={[styles.kpiLabel, { marginLeft: 6 }]}>{label}</Text>
        <Text style={[styles.kpiValue, { marginLeft: 6 }]}>{value}</Text>
        <View style={[styles.kpiDeltaRow, { marginLeft: 6 }]}>
          <Text style={[styles.kpiDeltaPill, { backgroundColor: pillBg, color: pillFg }]}>
            {sign}
            {Math.abs(rounded).toFixed(1)}
            {suffix}
          </Text>
          <Text style={styles.kpiDeltaLabel}>vs prior</Text>
        </View>
      </View>
    </View>
  );
}

function RevenueTrendCard({
  data,
  total,
  width = 522,
  height = 110,
}: {
  data: TimeMetric[];
  total: number;
  width?: number;
  height?: number;
}) {
  const padding = { top: 12, right: 12, bottom: 18, left: 28 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;
  const max = Math.max(...data.map((d) => d.revenue), 1);
  const stepX = data.length > 1 ? innerW / (data.length - 1) : innerW;

  const points = data.map((d, i) => {
    const x = padding.left + i * stepX;
    const y = padding.top + innerH - (d.revenue / max) * innerH;
    return { x, y, value: d.revenue, label: d.label };
  });

  const linePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath = `M ${points[0].x},${padding.top + innerH} L ${linePoints
    .split(" ")
    .join(" L ")} L ${points[points.length - 1].x},${padding.top + innerH} Z`;

  return (
    <View style={styles.trendCard} wrap={false}>
      <View style={styles.trendHeader}>
        <View>
          <Text style={styles.trendLabel}>Total revenue</Text>
          <Text style={styles.trendTotal}>{formatMoney(total)}</Text>
        </View>
        <Text style={{ fontSize: 8, color: palette.ink400 }}>
          {data[0].label} to {data[data.length - 1].label}
        </Text>
      </View>

      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={palette.brand} stopOpacity={0.35} />
            <Stop offset="100%" stopColor={palette.brand} stopOpacity={0.02} />
          </LinearGradient>
        </Defs>

        <G>
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <Line
              key={t}
              x1={padding.left}
              y1={padding.top + innerH * t}
              x2={padding.left + innerW}
              y2={padding.top + innerH * t}
              stroke={palette.ink100}
              strokeWidth={0.5}
            />
          ))}
        </G>

        <Path d={areaPath} fill="url(#trendFill)" />
        <Polyline points={linePoints} fill="none" stroke={palette.brand} strokeWidth={1.6} />

        {points.map((p, i) => (
          <G key={i}>
            <Rect x={p.x - 1.5} y={p.y - 1.5} width={3} height={3} fill={palette.brand} rx={1.5} />
          </G>
        ))}

        {points.length <= 12 &&
          points.map((p, i) => (
            <Text
              key={i}
              x={p.x}
              y={height - 4}
              style={{ fontSize: 6, fill: palette.ink400, textAnchor: "middle" }}
            >
              {p.label}
            </Text>
          ))}
      </Svg>
    </View>
  );
}

function CategoryBars({ data }: { data: NamedMetric[] }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const colors = [palette.brand, palette.emerald, palette.amber, "#EC4899", "#06B6D4", "#8B5CF6"];

  return (
    <View
      style={{
        backgroundColor: palette.white,
        border: `1pt solid ${palette.ink100}`,
        borderRadius: 8,
        padding: 12,
      }}
      wrap={false}
    >
      {data.slice(0, 6).map((row, i) => {
        const pct = (row.value / max) * 100;
        return (
          <View key={row.name} style={{ marginBottom: i === Math.min(data.length, 6) - 1 ? 0 : 6 }}>
            <View style={styles.catRow}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                <View
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 2,
                    backgroundColor: colors[i % colors.length],
                  }}
                />
                <Text style={styles.catName}>{row.name}</Text>
              </View>
              <Text style={styles.catValue}>{formatMoney(row.value)}</Text>
            </View>
            <View style={styles.catBarTrack}>
              <View
                style={[
                  styles.catBarFill,
                  { width: `${pct}%`, backgroundColor: colors[i % colors.length] },
                ]}
              />
            </View>
          </View>
        );
      })}
    </View>
  );
}

function ItemTable({ items }: { items: ItemPerformance[] }) {
  return (
    <View style={styles.table}>
      <View style={styles.tableHead} fixed>
        <Text style={[styles.th, { flex: 2.4 }]}>Item</Text>
        <Text style={[styles.th, { flex: 1.4 }]}>Category</Text>
        <Text style={[styles.th, { flex: 0.7, textAlign: "right" }]}>Units</Text>
        <Text style={[styles.th, { flex: 1.2, textAlign: "right" }]}>Revenue</Text>
        <Text style={[styles.th, { flex: 0.9, textAlign: "right" }]}>Margin</Text>
      </View>
      {items.map((item, idx) => (
        <View
          key={item.itemId}
          style={[styles.tableRow, idx % 2 === 1 ? styles.tableRowAlt : {}]}
          wrap={false}
        >
          <Text style={[styles.tdPrimary, { flex: 2.4 }]}>{item.itemName}</Text>
          <Text style={[styles.td, { flex: 1.4 }]}>{item.category}</Text>
          <Text style={[styles.td, { flex: 0.7, textAlign: "right" }]}>{item.quantity}</Text>
          <Text style={[styles.tdPrimary, { flex: 1.2, textAlign: "right" }]}>
            {formatMoney(item.revenue)}
          </Text>
          <Text
            style={[
              styles.tdPrimary,
              {
                flex: 0.9,
                textAlign: "right",
                color: item.marginPercent >= 30 ? palette.emerald : item.marginPercent >= 15 ? palette.amber : palette.rose,
              },
            ]}
          >
            {item.marginPercent.toFixed(1)}%
          </Text>
        </View>
      ))}
    </View>
  );
}

function RiskRow({ risk }: { risk: InventoryRisk }) {
  const isCritical = risk.severity === "low-stock";
  const tone = isCritical
    ? { bg: palette.roseSoft, color: palette.rose, label: "Low Stock" }
    : { bg: palette.amberSoft, color: palette.amber, label: "Slow" };

  return (
    <View style={[styles.riskItem, { backgroundColor: tone.bg }]} wrap={false}>
      <View style={[styles.riskDot, { backgroundColor: tone.color }]} />
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Text style={styles.riskName}>{risk.itemName}</Text>
          <Text style={[styles.riskBadge, { backgroundColor: palette.white, color: tone.color }]}>
            {tone.label}
          </Text>
        </View>
        <Text style={styles.riskReason}>{risk.reason}</Text>
      </View>
    </View>
  );
}

function InsightCard({ insight }: { insight: BusinessInsight }) {
  const tone = severityTone[insight.severity];
  return (
    <View
      style={[
        styles.insight,
        { borderLeftColor: tone.border, backgroundColor: insight.severity === "neutral" ? palette.surface : tone.bg },
      ]}
      wrap={false}
    >
      <View style={styles.insightHead}>
        <Text style={styles.insightTitle}>{insight.title}</Text>
        <Text style={[styles.insightChip, { backgroundColor: palette.white, color: tone.fg }]}>
          {insight.severity}
        </Text>
      </View>
      <Text style={styles.insightDetail}>{insight.detail}</Text>
    </View>
  );
}

function Footer({
  page,
  totalPages,
  generatedAt,
  business,
}: {
  page: number;
  totalPages: number;
  generatedAt: string;
  business: string;
}) {
  return (
    <View style={styles.footer} fixed>
      <Text>
        {business} - Generated {generatedAt}
      </Text>
      <Text>
        Page {page} of {totalPages}
      </Text>
    </View>
  );
}
