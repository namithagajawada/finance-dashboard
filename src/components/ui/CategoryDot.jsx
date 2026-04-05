import { CATEGORY_COLORS } from "../../constants";

/**
 * Small colored dot representing a transaction category.
 */
export function CategoryDot({ category, size = 8 }) {
  return (
    <span
      style={{
        display:      "inline-block",
        width:        size,
        height:       size,
        borderRadius: "50%",
        background:   CATEGORY_COLORS[category] || "#6B7280",
        flexShrink:   0,
      }}
    />
  );
}
