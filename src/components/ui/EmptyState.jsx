import { useTheme } from "../../hooks/useTheme";

/**
 * Generic empty state display — used when no data matches filters.
 */
export function EmptyState({ icon = "🔍", title = "Nothing here", description = "" }) {
  const t = useTheme();

  return (
    <div
      style={{
        padding:    "56px 24px",
        textAlign:  "center",
        display:    "flex",
        flexDirection: "column",
        alignItems: "center",
        gap:        10,
      }}
    >
      <div style={{ fontSize: 38, lineHeight: 1 }}>{icon}</div>
      <p style={{ color: t.text, fontSize: 16, fontWeight: 700 }}>{title}</p>
      {description && (
        <p style={{ color: t.sub, fontSize: 14, maxWidth: 300 }}>{description}</p>
      )}
    </div>
  );
}
