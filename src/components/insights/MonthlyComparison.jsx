import {
  BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { useMonthly } from "../../hooks/useMonthly";
import { formatCompact } from "../../utils/formatters";
import { Card } from "../ui/Card";
import { ChartTooltip } from "../ui/ChartTooltip";

export function MonthlyComparison() {
  const { state } = useApp();
  const t         = useTheme();
  const monthly   = useMonthly(state.transactions);

  return (
    <Card>
      <div style={{ marginBottom: 18 }}>
        <h3 style={{ color: t.text, fontSize: 15, fontWeight: 700, margin: 0 }}>
          Monthly Comparison
        </h3>
        <p style={{ color: t.sub, fontSize: 13, margin: "4px 0 0" }}>
          Income vs expenses across all months
        </p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={monthly} margin={{ top: 4, right: 4, left: -16, bottom: 0 }} barCategoryGap="35%">
          <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
          <XAxis dataKey="month" tick={{ fill: t.sub, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: t.sub, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={formatCompact} />
          <Tooltip content={<ChartTooltip />} />
          <Bar dataKey="income"  name="Income"  fill={t.accent} radius={[5, 5, 0, 0]} />
          <Bar dataKey="expense" name="Expense" fill={t.danger} radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
        {[
          { label: "Income",  color: t.accent },
          { label: "Expense", color: t.danger },
        ].map(({ label, color }) => (
          <span
            key={label}
            style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: t.sub }}
          >
            <span
              style={{
                width:        10,
                height:       10,
                borderRadius: 2,
                background:   color,
                display:      "inline-block",
              }}
            />
            {label}
          </span>
        ))}
      </div>
    </Card>
  );
}
