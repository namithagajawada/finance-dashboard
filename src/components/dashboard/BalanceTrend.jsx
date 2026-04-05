import {
  AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { useMonthly } from "../../hooks/useMonthly";
import { formatCompact } from "../../utils/formatters";
import { Card } from "../ui/Card";
import { ChartTooltip } from "../ui/ChartTooltip";

export function BalanceTrend() {
  const { state } = useApp();
  const t       = useTheme();
  const monthly = useMonthly(state.transactions);

  return (
    <Card>
      <div style={{ marginBottom: 18 }}>
        <h3 style={{ color: t.text, fontSize: 15, fontWeight: 700, margin: 0 }}>
          Balance Trend
        </h3>
        <p style={{ color: t.sub, fontSize: 13, margin: "4px 0 0" }}>
          Monthly income vs expenses — 6 months
        </p>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={monthly} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={t.accent} stopOpacity={0.25} />
              <stop offset="95%" stopColor={t.accent} stopOpacity={0}    />
            </linearGradient>
            <linearGradient id="gradExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={t.danger} stopOpacity={0.2} />
              <stop offset="95%" stopColor={t.danger} stopOpacity={0}   />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
          <XAxis dataKey="month" tick={{ fill: t.sub, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: t.sub, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={formatCompact} />
          <Tooltip content={<ChartTooltip />} />

          <Area
            type="monotone"
            dataKey="income"
            name="Income"
            stroke={t.accent}
            strokeWidth={2.5}
            fill="url(#gradIncome)"
            dot={{ r: 4, fill: t.accent, stroke: t.card, strokeWidth: 2 }}
            activeDot={{ r: 6 }}
          />
          <Area
            type="monotone"
            dataKey="expense"
            name="Expense"
            stroke={t.danger}
            strokeWidth={2.5}
            fill="url(#gradExpense)"
            dot={{ r: 4, fill: t.danger, stroke: t.card, strokeWidth: 2 }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
        {[
          { label: "Income",  color: t.accent },
          { label: "Expense", color: t.danger },
        ].map(({ label, color }) => (
          <span
            key={label}
            style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: t.sub }}
          >
            <span style={{ width: 10, height: 10, borderRadius: 2, background: color, display: "inline-block" }} />
            {label}
          </span>
        ))}
      </div>
    </Card>
  );
}
