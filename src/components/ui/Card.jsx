import { useTheme } from "../../hooks/useTheme";

/**
 * Base card container with theme-aware background, border, and radius.
 */
export function Card({ children, style, className }) {
  const t = useTheme();

  return (
    <div
      className={className}
      style={{
        background:   t.card,
        border:       `1px solid ${t.border}`,
        borderRadius: 16,
        padding:      24,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
