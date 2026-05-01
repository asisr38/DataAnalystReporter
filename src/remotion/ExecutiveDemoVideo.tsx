import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { PropsWithChildren, ReactNode } from "react";

const colors = {
  ink: "#08111f",
  ink2: "#111827",
  panel: "rgba(255,255,255,0.92)",
  panelDark: "rgba(15,23,42,0.86)",
  muted: "#64748b",
  line: "rgba(148,163,184,0.24)",
  indigo: "#6366f1",
  violet: "#7c3aed",
  cyan: "#06b6d4",
  emerald: "#10b981",
  amber: "#f59e0b",
  rose: "#f43f5e",
};

const fontFamily =
  "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

type SceneProps = {
  start: number;
  duration: number;
};

type Kpi = {
  label: string;
  value: string;
  delta: string;
  tone: string;
};

const kpis: Kpi[] = [
  { label: "Revenue", value: "$84.2K", delta: "+12.8%", tone: colors.emerald },
  { label: "Profit", value: "$23.6K", delta: "+8.4%", tone: colors.cyan },
  { label: "Orders", value: "1,248", delta: "+6.1%", tone: colors.indigo },
  { label: "Margin", value: "28.1%", delta: "+2.2 pts", tone: colors.violet },
];

const recommendations = [
  {
    label: "Win",
    title: "Afternoon demand is strongest",
    detail: "Schedule extra coverage between 2 PM and 5 PM.",
    color: colors.emerald,
  },
  {
    label: "Watch",
    title: "Slow-moving pantry items need attention",
    detail: "Discount aging stock before next supplier order.",
    color: colors.amber,
  },
  {
    label: "Note",
    title: "Expense pressure is rising",
    detail: "Review packaging and delivery fees this month.",
    color: colors.indigo,
  },
];

const workflow = [
  { title: "Choose a business", detail: "Cafe, grocery, restaurant, bakery, and local retail datasets." },
  { title: "Upload CSVs", detail: "Bring in sales, expenses, inventory, and item performance." },
  { title: "Export PDF", detail: "Share a polished report with clear next steps." },
];

const revenueBars = [72, 58, 86, 64, 92, 78, 88];
const itemRows = [
  ["Espresso", "$12.4K", "+18%"],
  ["Lunch combo", "$9.8K", "+11%"],
  ["Pantry staples", "$7.1K", "-4%"],
  ["Prepared meals", "$6.6K", "+9%"],
];
const inventoryRows = [
  ["Coffee beans", "2 days", colors.amber],
  ["Fresh produce", "1 day", colors.rose],
  ["Paper bags", "6 days", colors.emerald],
];

const ease = Easing.bezier(0.16, 1, 0.3, 1);

function clampInterpolate(frame: number, input: [number, number], output: [number, number]) {
  return interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
}

function sceneProgress(frame: number, start: number, duration: number) {
  return clampInterpolate(frame, [start, start + duration], [0, 1]);
}

function enterStyle(frame: number, start: number, y = 26, delay = 0) {
  const localStart = start + delay;
  const opacity = clampInterpolate(frame, [localStart, localStart + 18], [0, 1]);
  const translateY = clampInterpolate(frame, [localStart, localStart + 26], [y, 0]);
  return {
    opacity,
    transform: `translateY(${translateY}px)`,
  };
}

function Background({ intensity = 1 }: { intensity?: number }) {
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 12% 10%, rgba(99,102,241,0.30), transparent 28%), radial-gradient(circle at 82% 18%, rgba(6,182,212,0.20), transparent 26%), linear-gradient(135deg, #07111f 0%, #111827 48%, #21113d 100%)",
        fontFamily,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.12 * intensity,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "58px 58px",
        }}
      />
    </AbsoluteFill>
  );
}

function LogoMark({ size = 84 }: { size?: number }) {
  return (
    <Img
      src={staticFile("brand/data-analyst-reporter-mark.svg")}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.25,
        boxShadow: "0 26px 70px rgba(79,70,229,0.35)",
      }}
    />
  );
}

function Pill({ children, color = colors.indigo }: { children: string; color?: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        width: "fit-content",
        borderRadius: 999,
        border: `1px solid ${color}55`,
        background: `${color}1f`,
        color: "#eef2ff",
        padding: "10px 16px",
        fontSize: 22,
        fontWeight: 760,
        letterSpacing: 0,
      }}
    >
      {children}
    </div>
  );
}

function OpeningScene({ start, duration }: SceneProps) {
  const frame = useCurrentFrame();
  const progress = sceneProgress(frame, start, duration);
  const orbX = interpolate(progress, [0, 1], [-28, 34]);
  const previewEnter = enterStyle(frame, start + 36, 22);

  return (
    <AbsoluteFill>
      <Background />
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 120,
          right: 120,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          ...enterStyle(frame, start + 5, 18),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <LogoMark size={72} />
          <div>
            <div style={{ color: "#c7d2fe", fontSize: 20, letterSpacing: 3.8, textTransform: "uppercase" }}>
              Small Business Analytics
            </div>
            <div style={{ color: "white", fontSize: 30, fontWeight: 780, marginTop: 4 }}>Data Analyst Reporter</div>
          </div>
        </div>
        <Pill color={colors.emerald}>Monthly briefing</Pill>
      </div>

      <div
        style={{
          position: "absolute",
          left: 128,
          top: 270,
          width: 820,
          color: "white",
          ...enterStyle(frame, start + 22, 30),
        }}
      >
        <div style={{ fontSize: 82, lineHeight: 0.96, fontWeight: 820, letterSpacing: 0 }}>
          Your business data should tell you what to do next.
        </div>
        <div style={{ marginTop: 34, width: 690, color: "#cbd5e1", fontSize: 30, lineHeight: 1.35 }}>
          Turn sales, expenses, inventory, and item performance into a clear owner-ready report.
        </div>
      </div>

      <div style={{ position: "absolute", left: 128, bottom: 96, display: "flex", gap: 18 }}>
        {[
          ["Sales", "Revenue by day"],
          ["Expenses", "Cost pressure"],
          ["Inventory", "Stock risk"],
        ].map(([label, detail], index) => (
          <div
            key={label}
            style={{
              width: 248,
              borderRadius: 22,
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.16)",
              padding: 22,
              ...enterStyle(frame, start + 62 + index * 8, 20),
            }}
          >
            <div style={{ color: "#ffffff", fontSize: 24, fontWeight: 820 }}>{label}</div>
            <div style={{ color: "#cbd5e1", fontSize: 18, marginTop: 8 }}>{detail}</div>
            <div style={{ display: "flex", gap: 7, alignItems: "end", height: 58, marginTop: 18 }}>
              {[24, 44, 30, 50, 38].map((height, barIndex) => (
                <div
                  key={`${label}-${barIndex}`}
                  style={{
                    width: 30,
                    height,
                    borderRadius: 8,
                    background: `linear-gradient(180deg, ${colors.cyan}, ${colors.indigo})`,
                    opacity: 0.9,
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          right: 110,
          top: 236,
          width: 610,
          height: 650,
          borderRadius: 34,
          border: "1px solid rgba(255,255,255,0.18)",
          background: "rgba(255,255,255,0.08)",
          boxShadow: "0 40px 120px rgba(0,0,0,0.28)",
          padding: 26,
          opacity: previewEnter.opacity,
          transform: `translateX(${orbX}px) rotate(-2deg) ${previewEnter.transform}`,
        }}
      >
        <MetricPreview label="Revenue" value="$84,216" color={colors.emerald} delay={0} />
        <MetricPreview label="Expenses" value="$60,589" color={colors.rose} delay={10} />
        <MetricPreview label="Inventory at risk" value="9 items" color={colors.amber} delay={20} />
        <MetricPreview label="Analyst notes" value="7 actions" color={colors.indigo} delay={30} />
        <div
          style={{
            marginTop: 12,
            borderRadius: 22,
            background: "rgba(255,255,255,0.09)",
            border: "1px solid rgba(255,255,255,0.14)",
            padding: 20,
            ...enterStyle(frame, start + 86, 18),
          }}
        >
          <div style={{ color: "#cbd5e1", fontSize: 20, marginBottom: 14 }}>Weekly revenue shape</div>
          <div style={{ display: "flex", alignItems: "end", gap: 10, height: 86 }}>
            {revenueBars.map((height, index) => (
              <div
                key={height}
                style={{
                  flex: 1,
                  height: `${height}%`,
                  borderRadius: "10px 10px 5px 5px",
                  background: index === 4 ? colors.emerald : "rgba(199,210,254,0.62)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

function MetricPreview({ label, value, color, delay }: { label: string; value: string; color: string; delay: number }) {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        marginBottom: 18,
        borderRadius: 22,
        padding: "18px 20px",
        background: "rgba(255,255,255,0.10)",
        border: "1px solid rgba(255,255,255,0.15)",
        ...enterStyle(frame, 50 + delay, 18),
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", color: "#cbd5e1", fontSize: 20 }}>
        <span>{label}</span>
        <span style={{ display: "inline-block", width: 12, height: 12, borderRadius: 999, background: color }} />
      </div>
      <div style={{ marginTop: 8, color: "white", fontSize: 38, fontWeight: 820 }}>{value}</div>
    </div>
  );
}

function DashboardScene({ start, duration }: SceneProps) {
  const frame = useCurrentFrame();
  const reveal = sceneProgress(frame, start + 10, 50);
  const scale = interpolate(reveal, [0, 1], [0.94, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#f4f6fb", fontFamily }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 2% 0%, rgba(99,102,241,0.15), transparent 30%), radial-gradient(circle at 92% 8%, rgba(6,182,212,0.10), transparent 24%)",
        }}
      />
      <div style={{ position: "absolute", left: 96, top: 64, ...enterStyle(frame, start + 4, 24) }}>
        <Pill color={colors.indigo}>Dashboard reveal</Pill>
        <h2 style={{ margin: "22px 0 0", color: colors.ink, fontSize: 54, lineHeight: 1.02, width: 660 }}>
          See the full report without opening a spreadsheet.
        </h2>
      </div>
      <div style={{ position: "absolute", top: 82, right: 118, display: "flex", gap: 18, ...enterStyle(frame, start + 18, 20) }}>
        {[
          ["8", "Owner-ready KPIs"],
          ["4", "Chart views"],
          ["7", "Analyst actions"],
        ].map(([value, label]) => (
          <div
            key={label}
            style={{
              width: 210,
              borderRadius: 22,
              background: "#ffffff",
              border: "1px solid rgba(15,23,42,0.10)",
              boxShadow: "0 22px 55px rgba(15,23,42,0.10)",
              padding: 22,
            }}
          >
            <div style={{ color: colors.indigo, fontSize: 42, fontWeight: 860, lineHeight: 1 }}>{value}</div>
            <div style={{ color: colors.muted, fontSize: 17, fontWeight: 720, marginTop: 8 }}>{label}</div>
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          bottom: 46,
          height: 780,
          borderRadius: 34,
          background: "#ffffff",
          border: "1px solid rgba(15,23,42,0.10)",
          boxShadow: "0 42px 110px rgba(15,23,42,0.16)",
          overflow: "hidden",
          opacity: reveal,
          transform: `scale(${scale}) translateY(${(1 - reveal) * 28}px)`,
        }}
      >
        <DashboardMockup />
      </div>
    </AbsoluteFill>
  );
}

function DashboardMockup() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", height: "100%" }}>
      <aside style={{ background: "#101827", color: "white", padding: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 42 }}>
          <LogoMark size={52} />
          <div style={{ fontWeight: 800, fontSize: 22, lineHeight: 1.05 }}>Data Analyst Reporter</div>
        </div>
        {["Corner Market", "Monthly", "Sales", "Expenses", "Inventory", "Insights"].map((item, index) => (
          <div
            key={item}
            style={{
              height: 48,
              borderRadius: 14,
              padding: "13px 16px",
              marginBottom: 10,
              background: index < 2 ? "rgba(99,102,241,0.28)" : "rgba(255,255,255,0.06)",
              color: index < 2 ? "#ffffff" : "#cbd5e1",
              fontSize: 18,
              fontWeight: 720,
            }}
          >
            {item}
          </div>
        ))}
      </aside>
      <main style={{ padding: 34 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ color: colors.muted, fontSize: 18, textTransform: "uppercase", letterSpacing: 2.2 }}>
              Monthly report
            </div>
            <h3 style={{ margin: "6px 0 0", fontSize: 36, color: colors.ink }}>Corner Market April 2026</h3>
          </div>
          <div
            style={{
              borderRadius: 14,
              background: `linear-gradient(135deg, ${colors.indigo}, ${colors.violet})`,
              color: "white",
              padding: "15px 22px",
              fontSize: 18,
              fontWeight: 780,
            }}
          >
            Export PDF
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, marginTop: 28 }}>
          {kpis.map((kpi) => (
            <KpiCard key={kpi.label} kpi={kpi} />
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.25fr 0.85fr 0.9fr", gap: 20, marginTop: 22 }}>
          <ChartPanel title="Revenue trend">
            <LineChart />
          </ChartPanel>
          <ChartPanel title="Category sales">
            <BarChart />
          </ChartPanel>
          <ChartPanel title="Inventory watch">
            <InventoryMiniList />
          </ChartPanel>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 20, marginTop: 20 }}>
          <ItemTable />
          <RecommendationMiniPanel />
        </div>
      </main>
    </div>
  );
}

function KpiCard({ kpi }: { kpi: Kpi }) {
  return (
    <div
      style={{
        borderRadius: 22,
        border: `1px solid ${colors.line}`,
        background: "#f8fafc",
        padding: 22,
      }}
    >
      <div style={{ color: colors.muted, fontSize: 16, fontWeight: 720 }}>{kpi.label}</div>
      <div style={{ marginTop: 12, color: colors.ink, fontSize: 38, fontWeight: 840 }}>{kpi.value}</div>
      <div style={{ marginTop: 10, color: kpi.tone, fontSize: 17, fontWeight: 780 }}>{kpi.delta}</div>
    </div>
  );
}

function ChartPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={{ borderRadius: 22, border: `1px solid ${colors.line}`, background: "#ffffff", padding: 22 }}>
      <div style={{ color: colors.ink, fontSize: 20, fontWeight: 820, marginBottom: 20 }}>{title}</div>
      {children}
    </div>
  );
}

function LineChart() {
  const frame = useCurrentFrame();
  const progress = sceneProgress(frame, 52, 55);
  const points = [38, 54, 47, 62, 58, 74, 83, 78, 91, 98];
  const width = 760;
  const height = 210;
  const drawn = Math.max(2, Math.floor(points.length * progress));
  const coords = points.slice(0, drawn).map((point, index) => {
    const x = (index / (points.length - 1)) * width;
    const y = height - (point / 110) * height;
    return `${x},${y}`;
  });

  return (
    <svg width="100%" height="250" viewBox={`0 0 ${width} 250`}>
      {[0, 1, 2, 3].map((line) => (
        <line key={line} x1="0" x2={width} y1={line * 58 + 10} y2={line * 58 + 10} stroke="#e2e8f0" />
      ))}
      <polyline points={coords.join(" ")} fill="none" stroke={colors.indigo} strokeWidth="8" strokeLinecap="round" />
      {coords.map((coord) => {
        const [x, y] = coord.split(",").map(Number);
        return <circle key={coord} cx={x} cy={y} r="7" fill={colors.indigo} />;
      })}
    </svg>
  );
}

function BarChart() {
  const frame = useCurrentFrame();
  const values = [82, 66, 49, 42, 28];
  return (
    <div style={{ display: "flex", alignItems: "end", gap: 18, height: 250, paddingTop: 28 }}>
      {values.map((value, index) => {
        const height = clampInterpolate(frame, [46 + index * 8, 84 + index * 8], [0, value]);
        return (
          <div key={value} style={{ flex: 1, display: "flex", alignItems: "end", height: "100%" }}>
            <div
              style={{
                width: "100%",
                height: `${height}%`,
                borderRadius: "14px 14px 6px 6px",
                background: `linear-gradient(180deg, ${index === 0 ? colors.emerald : colors.cyan}, ${colors.indigo})`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

function InventoryMiniList() {
  return (
    <div style={{ display: "grid", gap: 13, height: 250, alignContent: "center" }}>
      {inventoryRows.map(([item, days, color]) => (
        <div key={item} style={{ borderRadius: 15, background: "#f8fafc", padding: "15px 16px", border: "1px solid #e2e8f0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: colors.ink, fontSize: 17, fontWeight: 820 }}>
            <span>{item}</span>
            <span style={{ color }}>{days}</span>
          </div>
          <div style={{ marginTop: 10, height: 8, borderRadius: 999, background: "#e2e8f0" }}>
            <div style={{ width: days === "1 day" ? "28%" : days === "2 days" ? "42%" : "78%", height: "100%", borderRadius: 999, background: color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function ItemTable() {
  return (
    <div style={{ borderRadius: 22, border: `1px solid ${colors.line}`, background: "#ffffff", padding: 22 }}>
      <div style={{ color: colors.ink, fontSize: 20, fontWeight: 820, marginBottom: 14 }}>Item performance</div>
      <div style={{ display: "grid", gap: 10 }}>
        {itemRows.map(([item, sales, delta]) => (
          <div key={item} style={{ display: "grid", gridTemplateColumns: "1fr 120px 90px", alignItems: "center", borderRadius: 13, background: "#f8fafc", padding: "12px 14px", color: colors.ink, fontSize: 17, fontWeight: 760 }}>
            <span>{item}</span>
            <span style={{ color: colors.muted }}>{sales}</span>
            <span style={{ color: delta.startsWith("+") ? colors.emerald : colors.amber }}>{delta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecommendationMiniPanel() {
  return (
    <div style={{ borderRadius: 22, border: `1px solid ${colors.line}`, background: "#111827", padding: 22, color: "white" }}>
      <div style={{ color: "#c7d2fe", fontSize: 20, fontWeight: 820, marginBottom: 14 }}>Next best actions</div>
      {["Restock produce first", "Staff up afternoons", "Trim delivery spend"].map((item, index) => (
        <div key={item} style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 13, fontSize: 18, fontWeight: 720, color: "#e5e7eb" }}>
          <span style={{ width: 26, height: 26, borderRadius: 9, display: "grid", placeItems: "center", background: index === 0 ? colors.amber : colors.indigo, color: "white", fontSize: 15 }}>{index + 1}</span>
          {item}
        </div>
      ))}
    </div>
  );
}

function InsightsScene({ start }: SceneProps) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background intensity={0.7} />
      <div style={{ position: "absolute", left: 118, top: 96, color: "white", ...enterStyle(frame, start + 4, 22) }}>
        <Pill color={colors.emerald}>Plain-English recommendations</Pill>
        <h2 style={{ margin: "26px 0 0", fontSize: 72, lineHeight: 1, width: 860 }}>
          Turn patterns into decisions your team can act on.
        </h2>
      </div>
      <div
        style={{
          position: "absolute",
          left: 132,
          top: 462,
          width: 650,
          borderRadius: 30,
          background: "rgba(255,255,255,0.10)",
          border: "1px solid rgba(255,255,255,0.16)",
          padding: 26,
          color: "white",
          ...enterStyle(frame, start + 30, 24),
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 24 }}>
          <div>
            <div style={{ color: "#c7d2fe", fontSize: 18, fontWeight: 760 }}>Hourly sales pattern</div>
            <div style={{ fontSize: 34, fontWeight: 850, marginTop: 6 }}>2-5 PM is the peak window</div>
          </div>
          <div style={{ color: colors.emerald, fontSize: 24, fontWeight: 840 }}>+18%</div>
        </div>
        <div style={{ display: "flex", alignItems: "end", gap: 12, height: 178 }}>
          {[32, 40, 52, 76, 96, 88, 61, 44].map((height, index) => (
            <div
              key={`${height}-${index}`}
              style={{
                flex: 1,
                height: `${height}%`,
                borderRadius: "13px 13px 6px 6px",
                background: index >= 3 && index <= 5 ? colors.emerald : "rgba(255,255,255,0.25)",
              }}
            />
          ))}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 136,
          width: 710,
          borderRadius: 30,
          background: colors.panel,
          border: "1px solid rgba(255,255,255,0.28)",
          boxShadow: "0 44px 120px rgba(0,0,0,0.34)",
          padding: 26,
          ...enterStyle(frame, start + 24, 28),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div>
            <div style={{ color: colors.muted, fontSize: 17, fontWeight: 760 }}>Analyst Recommendations</div>
            <div style={{ color: colors.ink, fontSize: 28, fontWeight: 840, marginTop: 4 }}>7 generated actions</div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 8,
              width: 318,
              fontSize: 15,
              fontWeight: 760,
            }}
          >
            {["All", "Wins", "Watch", "Notes"].map((item, index) => (
              <div
                key={item}
                style={{
                  textAlign: "center",
                  borderRadius: 11,
                  padding: "10px 0",
                  color: index === 2 ? "white" : colors.muted,
                  background: index === 2 ? `linear-gradient(135deg, ${colors.indigo}, ${colors.violet})` : "#eef2f7",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        {recommendations.map((item, index) => (
          <Recommendation key={item.title} item={item} delay={start + 42 + index * 18} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 132, bottom: 82, display: "flex", gap: 18 }}>
        {["Strongest hours", "Low-stock risk", "Expense mix"].map((item, index) => (
          <div
            key={item}
            style={{
              borderRadius: 18,
              background: "rgba(255,255,255,0.09)",
              border: "1px solid rgba(255,255,255,0.16)",
              color: "#e5e7eb",
              padding: "18px 22px",
              fontSize: 24,
              fontWeight: 760,
              ...enterStyle(frame, start + 72 + index * 10, 20),
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
}

function Recommendation({ item, delay }: { item: (typeof recommendations)[number]; delay: number }) {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        borderRadius: 20,
        border: `1px solid ${item.color}33`,
        background: `${item.color}12`,
        padding: 22,
        marginTop: 14,
        ...enterStyle(frame, delay, 24),
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ color: colors.ink, fontSize: 25, fontWeight: 840 }}>{item.title}</div>
        <div
          style={{
            color: item.color,
            borderRadius: 999,
            border: `1px solid ${item.color}55`,
            padding: "7px 12px",
            fontSize: 14,
            fontWeight: 820,
            textTransform: "uppercase",
          }}
        >
          {item.label}
        </div>
      </div>
      <div style={{ color: colors.muted, fontSize: 19, marginTop: 9 }}>{item.detail}</div>
    </div>
  );
}

function WorkflowScene({ start }: SceneProps) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#f8fafc", fontFamily }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 12%, rgba(99,102,241,0.16), transparent 24%), radial-gradient(circle at 80% 85%, rgba(16,185,129,0.13), transparent 26%)",
        }}
      />
      <div style={{ position: "absolute", top: 104, left: 122, ...enterStyle(frame, start + 4, 22) }}>
        <Pill color={colors.violet}>How it works</Pill>
        <h2 style={{ margin: "24px 0 0", color: colors.ink, fontSize: 62, lineHeight: 1, width: 720 }}>
          From CSV to polished report in three practical steps.
        </h2>
      </div>
      <div style={{ position: "absolute", right: 122, top: 118, width: 570, ...enterStyle(frame, start + 18, 24) }}>
        <div style={{ borderRadius: 28, background: colors.ink2, color: "white", padding: 30, boxShadow: "0 30px 80px rgba(15,23,42,0.22)" }}>
          <div style={{ color: "#c7d2fe", fontSize: 20, fontWeight: 820 }}>Output preview</div>
          <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {["Revenue trend", "Expense mix", "Inventory risk", "Analyst notes"].map((item) => (
              <div key={item} style={{ borderRadius: 16, background: "rgba(255,255,255,0.08)", padding: 16, fontSize: 18, fontWeight: 760 }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 122, right: 122, bottom: 80, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
        {workflow.map((item, index) => (
          <WorkflowCard key={item.title} index={index} title={item.title} detail={item.detail} start={start + 34 + index * 18} />
        ))}
      </div>
    </AbsoluteFill>
  );
}

function WorkflowCard({ index, title, detail, start }: { index: number; title: string; detail: string; start: number }) {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        minHeight: 470,
        borderRadius: 30,
        background: "#ffffff",
        border: `1px solid ${colors.line}`,
        boxShadow: "0 28px 70px rgba(15,23,42,0.12)",
        padding: 34,
        ...enterStyle(frame, start, 34),
      }}
    >
      <div
        style={{
          width: 68,
          height: 68,
          borderRadius: 22,
          display: "grid",
          placeItems: "center",
          background: `linear-gradient(135deg, ${colors.indigo}, ${colors.violet})`,
          color: "white",
          fontSize: 30,
          fontWeight: 860,
        }}
      >
        {index + 1}
      </div>
      <h3 style={{ margin: "34px 0 0", color: colors.ink, fontSize: 38, lineHeight: 1.05 }}>{title}</h3>
      <p style={{ margin: "18px 0 0", color: colors.muted, fontSize: 24, lineHeight: 1.35 }}>{detail}</p>
      <div style={{ marginTop: 34 }}>
        <MiniUi index={index} />
      </div>
    </div>
  );
}

function MiniUi({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div style={{ display: "grid", gap: 10 }}>
        {["Corner Market", "Bluebird Cafe", "Main Street Bakery"].map((item, row) => (
          <div key={item} style={{ height: 44, borderRadius: 12, background: row === 0 ? "#eef2ff" : "#f1f5f9", color: colors.ink, padding: "11px 14px", fontSize: 17, fontWeight: 740 }}>
            {item}
          </div>
        ))}
      </div>
    );
  }
  if (index === 1) {
    return (
      <div style={{ border: "2px dashed #c7d2fe", borderRadius: 18, padding: 22, color: colors.indigo, fontSize: 19, fontWeight: 800 }}>
        sales.csv<br />expenses.csv<br />inventory.csv
      </div>
    );
  }
  return (
    <div style={{ height: 176, borderRadius: 18, background: colors.ink2, color: "white", padding: 18 }}>
      <div style={{ fontSize: 18, color: "#c7d2fe" }}>PDF report</div>
      <div style={{ marginTop: 14, height: 12, width: "86%", borderRadius: 999, background: "rgba(255,255,255,0.25)" }} />
      <div style={{ marginTop: 12, height: 12, width: "64%", borderRadius: 999, background: "rgba(255,255,255,0.16)" }} />
      <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div style={{ height: 48, borderRadius: 12, background: "rgba(99,102,241,0.42)" }} />
        <div style={{ height: 48, borderRadius: 12, background: "rgba(16,185,129,0.35)" }} />
      </div>
      <div style={{ marginTop: 20, height: 30, width: 118, borderRadius: 10, background: colors.indigo }} />
    </div>
  );
}

function ClosingScene({ start }: SceneProps) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background />
      <div style={{ position: "absolute", inset: 82, opacity: 0.5 }}>
        <DashboardMockup />
      </div>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8,17,31,0.72)" }} />
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "white", textAlign: "center" }}>
        <div style={enterStyle(frame, start + 10, 28)}>
          <LogoMark size={118} />
          <h2 style={{ margin: "34px auto 0", fontSize: 78, lineHeight: 1, fontWeight: 840, width: 940 }}>
            Data Analyst Reporter
          </h2>
          <p style={{ margin: "24px auto 0", color: "#cbd5e1", fontSize: 34, lineHeight: 1.32, width: 820 }}>
            Clear reports for better local business decisions.
          </p>
          <div style={{ marginTop: 42, display: "flex", justifyContent: "center", gap: 14 }}>
            {["Sales", "Expenses", "Inventory", "Insights"].map((item) => (
              <div
                key={item}
                style={{
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.18)",
                  background: "rgba(255,255,255,0.08)",
                  padding: "12px 18px",
                  fontSize: 20,
                  fontWeight: 760,
                  color: "#e5e7eb",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

function useSceneFade({ start, duration }: SceneProps) {
  const frame = useCurrentFrame();
  const fadeIn = clampInterpolate(frame, [start, start + 14], [0, 1]);
  const fadeOut = clampInterpolate(frame, [start + duration - 18, start + duration], [1, 0]);
  return Math.min(fadeIn, fadeOut);
}

function SceneLayer({ children, start, duration }: PropsWithChildren<SceneProps>) {
  const opacity = useSceneFade({ start, duration });
  return (
    <Sequence from={start} durationInFrames={duration}>
      <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>
    </Sequence>
  );
}

export function ExecutiveDemoVideo() {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ width, height, background: colors.ink, fontFamily }}>
      <SceneLayer start={0} duration={252}>
        <OpeningScene start={0} duration={252} />
      </SceneLayer>
      <SceneLayer start={240} duration={360}>
        <DashboardScene start={0} duration={360} />
      </SceneLayer>
      <SceneLayer start={570} duration={420}>
        <InsightsScene start={0} duration={420} />
      </SceneLayer>
      <SceneLayer start={960} duration={390}>
        <WorkflowScene start={0} duration={390} />
      </SceneLayer>
      <SceneLayer start={1320} duration={300}>
        <ClosingScene start={0} duration={300} />
      </SceneLayer>
    </AbsoluteFill>
  );
}
