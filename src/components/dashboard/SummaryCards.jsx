import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { useStats } from "../../hooks/useStats";
import { useApp } from "../../context/AppContext";
import { formatCompact } from "../../utils/formatters";

function SummaryCard({ title, value, sub, trend, icon: Icon, accent, delay }) {
  const t = useTheme();
  const positive = trend >= 0;

  return (
    <div
      className="anim-fadeUp"
      style={{
        animationDelay: `${delay}s`,
        background:     accent
          ? `linear-gradient(135deg, ${t.accentFade}, transparent)`
          : t.card,
        border:       `1px solid ${accent ? t.accent + "35" : t.border}`,
        borderRadius: 16,
        padding:      22,
      }}
    >
      <div
        style={{
          display:        "flex",
          justifyContent: "space-between",
          alignItems:     "flex-start",
          marginBottom:   14,
        }}
      >
        <span style={{ color: t.sub, fontSize: 13, fontWeight: 500 }}>
          {title}
        </span>
        <div
          style={{
            background:     accent ? t.accentFade : t.hover,
            padding:        8,
            borderRadius:   10,
          }}
        >
          <Icon size={16} color={accent ? t.accent : t.sub} />
        </div>
      </div>

      <div
        style={{
          fontSize:      26,
          fontWeight:    700,
          color:         t.text,
          fontFamily:    "JetBrains Mono, monospace",
          letterSpacing: -0.5,
          marginBottom:  8,
        }}
      >
        {value}
      </div>

      {trend !== undefined ? (
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {positive
            ? <ArrowUpRight   size={13} color={t.accent} />
            : <ArrowDownRight size={13} color={t.danger} />
          }
          <span style={{ fontSize: 13, color: positive ? t.accent : t.danger, fontWeight: 600 }}>
            {Math.abs(trend)}%
          </span>
          <span style={{ fontSize: 13, color: t.sub }}>{sub}</span>
        </div>
      ) : (
        <span style={{ fontSize: 13, color: t.sub }}>{sub}</span>
      )}
    </div>
  );
}

export function SummaryCards() {
  const { state } = useApp();
  const stats = useStats(state.transactions);

  const cards = [
    {
      title:  "Total Balance",
      value:  formatCompact(stats.balance),
      sub:    "all time net",
      icon:   Wallet,
      accent: true,
      delay:  0,
    },
    {
      title: "This Month Income",
      value: formatCompact(stats.thisIncome),
      sub:   "vs last month",
      icon:  TrendingUp,
      trend: stats.incomeChange,
      delay: 0.06,
    },
    {
      title: "This Month Expenses",
      value: formatCompact(stats.thisExpenses),
      sub:   "vs last month",
      icon:  TrendingDown,
      trend: -stats.expenseChange,
      delay: 0.12,
    },
  ];

  return (
    <div
      style={{
        display:             "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
        gap:                 14,
      }}
    >
      {cards.map((card) => (
        <SummaryCard key={card.title} {...card} />
      ))}
    </div>
  );
}
