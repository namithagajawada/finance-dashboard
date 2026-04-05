import { useTheme } from "../hooks/useTheme";
import { InsightCards }       from "../components/insights/InsightCards";
import { MonthlyComparison }  from "../components/insights/MonthlyComparison";
import { CategoryBreakdown }  from "../components/insights/CategoryBreakdown";

export function Insights() {
  const t = useTheme();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div>
        <h2 style={{ color: t.text, fontSize: 21, fontWeight: 700, margin: 0 }}>
          Insights
        </h2>
        <p style={{ color: t.sub, fontSize: 13, margin: "4px 0 0" }}>
          Smart observations from your financial data
        </p>
      </div>

      <InsightCards />
      <MonthlyComparison />
      <CategoryBreakdown />
    </div>
  );
}
