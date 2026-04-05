import { useTheme } from "../../hooks/useTheme";

/**
 * Transaction type badge — green for income, red for expense.
 */
export function Badge({ type }) {
  const t = useTheme();
  const isIncome = type === "income";

  return (
    <span
      style={{
        background:    isIncome ? t.accentFade : t.dangerFade,
        color:         isIncome ? t.accent     : t.danger,
        padding:       "3px 10px",
        borderRadius:  20,
        fontSize:      12,
        fontWeight:    600,
        textTransform: "capitalize",
        whiteSpace:    "nowrap",
      }}
    >
      {type}
    </span>
  );
}
