import { Flame, Target, Activity, AlertTriangle } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { useStats } from "../../hooks/useStats";
import { useMonthly } from "../../hooks/useMonthly";
import { useCategoryBreakdown } from "../../hooks/useCategoryBreakdown";
import { formatCurrency, formatCompact } from "../../utils/formatters";

export function InsightCards() {
  const { state }   = useApp();
  const t           = useTheme();
  const stats       = useStats(state.transactions);
  const monthly     = useMonthly(state.transactions);
  const categories  = useCategoryBreakdown(state.transactions);

  const topCat      = categories[0];
  const totalExpenses = categories.reduce((sum, c) => sum + c.value, 0);
  const top3Share   = totalExpenses
    ? Math.round(categories.slice(0, 3).reduce((s, c) => s + c.value, 0) / totalExpenses * 100)
    : 0;

  const savingsRate = stats.thisIncome > 0
    ? Math.round((stats.thisIncome - stats.thisExpenses) / stats.thisIncome * 100)
    : 0;

  const curr = monthly[monthly.length - 1];
  const prev = monthly[monthly.length - 2];
  const expChange = curr && prev
    ? ((curr.expense - prev.expense) / prev.expense * 100).toFixed(1)
    : null;

  const cards = [
    {
      Icon:  Flame,
      color: t.danger,
      fade:  t.dangerFade,
      title: "Top Spending Category",
      value: topCat?.name || "N/A",
      desc:  topCat ? `${formatCurrency(topCat.value)} total spent` : "No data yet",
    },
    {
      Icon:  Target,
      color: t.accent,
      fade:  t.accentFade,
      title: "Savings Rate (Apr)",
      value: `${savingsRate}%`,
      desc:  savingsRate >= 20
        ? "🎉 Excellent — keep it up!"
        : savingsRate >= 10
          ? "👍 Decent — aim for 20%+"
          : "⚠️ Try to cut back on expenses",
    },
    {
      Icon:  Activity,
      color: t.purple,
      fade:  t.purpleFade,
      title: "Month-on-Month Expenses",
      value: expChange !== null ? `${expChange > 0 ? "+" : ""}${expChange}%` : "N/A",
      desc:  curr && prev
        ? `${formatCompact(prev.expense)} → ${formatCompact(curr.expense)}`
        : "Not enough data",
    },
    {
      Icon:  AlertTriangle,
      color: t.warning,
      fade:  t.warningFade,
      title: "Concentration Risk",
      value: `${top3Share}%`,
      desc:  categories.slice(0, 3).map((c) => c.name).join(", ") || "N/A",
    },
  ];

  return (
    <div
      style={{
        display:             "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
        gap:                 14,
      }}
    >
      {cards.map(({ Icon, color, fade, title, value, desc }, i) => (
        <div
          key={title}
          className="anim-fadeUp"
          style={{
            animationDelay: `${i * 0.07}s`,
            background:     t.card,
            border:         `1px solid ${t.border}`,
            borderRadius:   16,
            padding:        22,
          }}
        >
          <div
            style={{
              width:          40,
              height:         40,
              borderRadius:   12,
              background:     fade,
              display:        "flex",
              alignItems:     "center",
              justifyContent: "center",
              marginBottom:   14,
            }}
          >
            <Icon size={19} color={color} />
          </div>
          <div style={{ color: t.sub, fontSize: 13, marginBottom: 5 }}>{title}</div>
          <div
            style={{
              color:      t.text,
              fontSize:   22,
              fontWeight: 700,
              fontFamily: "JetBrains Mono, monospace",
              marginBottom: 4,
            }}
          >
            {value}
          </div>
          <div style={{ color: t.sub, fontSize: 13 }}>{desc}</div>
        </div>
      ))}
    </div>
  );
}
