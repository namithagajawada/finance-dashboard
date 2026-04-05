import { useTheme } from "../../hooks/useTheme";
import { formatCompact } from "../../utils/formatters";

/**
 * Custom Recharts tooltip component — theme-aware, clean card style.
 */
export function ChartTooltip({ active, payload, label }) {
  const t = useTheme();

  if (!active || !payload?.length) return null;

  return (
    <div
      style={{
        background:   t.card,
        border:       `1px solid ${t.border}`,
        borderRadius: 12,
        padding:      "10px 16px",
        boxShadow:    "0 4px 24px rgba(0,0,0,0.18)",
      }}
    >
      {label && (
        <div style={{ color: t.sub, fontSize: 12, marginBottom: 8 }}>
          {label}
        </div>
      )}
      {payload.map((entry, i) => (
        <div
          key={i}
          style={{
            display:     "flex",
            alignItems:  "center",
            gap:         8,
            marginBottom: i < payload.length - 1 ? 4 : 0,
          }}
        >
          <span
            style={{
              width:        8,
              height:       8,
              borderRadius: "50%",
              background:   entry.color,
              display:      "inline-block",
              flexShrink:   0,
            }}
          />
          <span
            style={{
              color:      t.text,
              fontSize:   13,
              fontFamily: "JetBrains Mono, monospace",
              fontWeight: 600,
            }}
          >
            {formatCompact(entry.value)}
          </span>
          <span style={{ color: t.sub, fontSize: 12 }}>{entry.name}</span>
        </div>
      ))}
    </div>
  );
}
