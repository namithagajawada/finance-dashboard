import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { Card } from "../ui/Card";
import { CategoryDot } from "../ui/CategoryDot";

export function RecentActivity() {
  const { state } = useApp();
  const t = useTheme();

  // Show the 6 most recent transactions
  const recent = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6);

  return (
    <Card>
      <h3
        style={{
          color:        t.text,
          fontSize:     15,
          fontWeight:   700,
          marginBottom: 16,
        }}
      >
        Recent Activity
      </h3>

      {recent.map((tx, i) => (
        <div
          key={tx.id}
          style={{
            display:        "flex",
            alignItems:     "center",
            justifyContent: "space-between",
            padding:        "11px 0",
            borderBottom:   i < recent.length - 1 ? `1px solid ${t.border}` : "none",
          }}
        >
          {/* Left: icon + details */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width:          36,
                height:         36,
                borderRadius:   10,
                background:     tx.type === "income" ? t.accentFade : t.dangerFade,
                display:        "flex",
                alignItems:     "center",
                justifyContent: "center",
                flexShrink:     0,
              }}
            >
              {tx.type === "income"
                ? <ArrowUpRight   size={15} color={t.accent} />
                : <ArrowDownRight size={15} color={t.danger} />
              }
            </div>

            <div>
              <div style={{ color: t.text, fontSize: 14, fontWeight: 600 }}>
                {tx.description}
              </div>
              <div
                style={{
                  color:       t.sub,
                  fontSize:    12,
                  display:     "flex",
                  alignItems:  "center",
                  gap:         6,
                  marginTop:   2,
                }}
              >
                {formatDate(tx.date)}
                <span>·</span>
                <CategoryDot category={tx.category} size={6} />
                {tx.category}
              </div>
            </div>
          </div>

          {/* Right: amount */}
          <span
            style={{
              color:      tx.type === "income" ? t.accent : t.danger,
              fontWeight: 700,
              fontFamily: "JetBrains Mono, monospace",
              fontSize:   14,
              flexShrink: 0,
            }}
          >
            {tx.type === "income" ? "+" : "−"}
            {formatCurrency(tx.amount)}
          </span>
        </div>
      ))}
    </Card>
  );
}
