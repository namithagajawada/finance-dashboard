import { useMemo } from "react";
import { toMonthKey, monthLabel } from "../utils/formatters";

/**
 * Groups transactions by month and returns sorted monthly summary data
 * suitable for use in Recharts area/bar charts.
 */
export function useMonthly(transactions) {
  return useMemo(() => {
    const map = {};

    transactions.forEach((tx) => {
      const key = toMonthKey(tx.date);
      if (!map[key]) map[key] = { income: 0, expense: 0 };
      map[key][tx.type] += tx.amount;
    });

    return Object.keys(map)
      .sort()
      .map((key) => ({
        month:   monthLabel(key),
        income:  map[key].income,
        expense: map[key].expense,
        net:     map[key].income - map[key].expense,
      }));
  }, [transactions]);
}
