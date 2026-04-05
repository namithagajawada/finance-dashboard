import { useMemo } from "react";
import { CATEGORY_COLORS } from "../constants";

/**
 * Aggregates all expense transactions by category and returns
 * a sorted array suitable for pie/bar charts and breakdowns.
 */
export function useCategoryBreakdown(transactions) {
  return useMemo(() => {
    const totals = {};

    transactions
      .filter((tx) => tx.type === "expense")
      .forEach((tx) => {
        totals[tx.category] = (totals[tx.category] || 0) + tx.amount;
      });

    return Object.entries(totals)
      .map(([name, value]) => ({
        name,
        value,
        color: CATEGORY_COLORS[name] || "#6B7280",
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);
}
