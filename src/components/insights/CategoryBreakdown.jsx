import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { useCategoryBreakdown } from "../../hooks/useCategoryBreakdown";
import { formatCurrency } from "../../utils/formatters";
import { Card } from "../ui/Card";
import { CategoryDot } from "../ui/CategoryDot";

export function CategoryBreakdown() {
  const { state }    = useApp();
  const t            = useTheme();
  const categories   = useCategoryBreakdown(state.transactions);
  const totalExpenses = categories.reduce((sum, c) => sum + c.value, 0);

  return (
    <Card>
      <h3
        style={{
          color:        t.text,
          fontSize:     15,
          fontWeight:   700,
          marginBottom: 18,
        }}
      >
        Expense Breakdown
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {categories.map((cat) => {
          const pct = totalExpenses ? (cat.value / totalExpenses * 100).toFixed(1) : 0;

          return (
            <div key={cat.name}>
              {/* Label row */}
              <div
                style={{
                  display:        "flex",
                  justifyContent: "space-between",
                  alignItems:     "center",
                  marginBottom:   7,
                }}
              >
                <span
                  style={{
                    display:     "flex",
                    alignItems:  "center",
                    gap:         8,
                    color:       t.text,
                    fontSize:    14,
                  }}
                >
                  <CategoryDot category={cat.name} size={9} />
                  {cat.name}
                </span>
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <span style={{ color: t.sub, fontSize: 13 }}>{pct}%</span>
                  <span
                    style={{
                      color:      t.text,
                      fontSize:   14,
                      fontWeight: 700,
                      fontFamily: "JetBrains Mono, monospace",
                      minWidth:   80,
                      textAlign:  "right",
                    }}
                  >
                    {formatCurrency(cat.value)}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div
                style={{
                  height:       6,
                  borderRadius: 3,
                  background:   t.hover,
                  overflow:     "hidden",
                }}
              >
                <div
                  style={{
                    height:     "100%",
                    width:      `${pct}%`,
                    background: cat.color,
                    borderRadius: 3,
                    transition: "width .8s ease",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
