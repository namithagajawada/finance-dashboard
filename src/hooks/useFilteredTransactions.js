import { useMemo } from "react";

/**
 * Applies search, category, type filters and sorting
 * to the transactions array. Returns a new sorted+filtered array.
 */
export function useFilteredTransactions(transactions, filters) {
  return useMemo(() => {
    let result = [...transactions];

    // Search filter
    if (filters.search) {
      const query = filters.search.toLowerCase();
      result = result.filter(
        (tx) =>
          tx.description.toLowerCase().includes(query) ||
          tx.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (filters.category !== "all") {
      result = result.filter((tx) => tx.category === filters.category);
    }

    // Type filter
    if (filters.type !== "all") {
      result = result.filter((tx) => tx.type === filters.type);
    }

    // Sorting
    const [field, direction] = filters.sort.split("-");
    result.sort((a, b) => {
      const aVal = field === "amount" ? a.amount : a.date;
      const bVal = field === "amount" ? b.amount : b.date;
      if (direction === "asc") return aVal > bVal ? 1 : -1;
      return aVal < bVal ? 1 : -1;
    });

    return result;
  }, [transactions, filters]);
}
