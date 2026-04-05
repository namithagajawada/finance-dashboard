import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { useCategoryBreakdown } from "../../hooks/useCategoryBreakdown";
import { formatCompact } from "../../utils/formatters";
import { Card } from "../ui/Card";
import { CategoryDot } from "../ui/CategoryDot";
import { ChartTooltip } from "../ui/ChartTooltip";

export function SpendingDonut() {
  const { state } = useApp();
  const t    = useTheme();
  const cats = useCategoryBreakdown(state.transactions);

  return (
    <Card>
      <div style={{ marginBottom: 14 }}>
        <h3 style={{ color: t.text, fontSize: 15, fontWeight: 700, margin: 0 }}>
          Spending
        </h3>
        <p style={{ color: t.sub, fontSize: 13, margin: "4px 0 0" }}>By category</p>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={cats}
            cx="50%"
            cy="50%"
            innerRadius={46}
            outerRadius={72}
            dataKey="value"
            startAngle={90}
            endAngle={-270}
            paddingAngle={2}
          >
            {cats.map((entry, i) => (
              <Cell key={i} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Category list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
        {cats.slice(0, 5).map((cat) => (
          <div
            key={cat.name}
            style={{
              display:        "flex",
              alignItems:     "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <CategoryDot category={cat.name} />
              <span style={{ color: t.sub, fontSize: 12 }}>{cat.name}</span>
            </div>
            <span
              style={{
                color:      t.text,
                fontSize:   12,
                fontFamily: "JetBrains Mono, monospace",
                fontWeight: 600,
              }}
            >
              {formatCompact(cat.value)}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
