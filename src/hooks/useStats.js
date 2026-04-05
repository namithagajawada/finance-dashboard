import { useMemo } from "react";
import { toMonthKey, pctChange } from "../utils/formatters";

/**
 * Computes summary statistics from the transactions array.
 * Returns balance, monthly income/expenses, and % change vs previous month.
 */
export function useStats(transactions) {
  return useMemo(() => {
    const THIS_MONTH = "2025-04";
    const PREV_MONTH = "2025-03";

    const thisTx = transactions.filter((t) => toMonthKey(t.date) === THIS_MONTH);
    const prevTx = transactions.filter((t) => toMonthKey(t.date) === PREV_MONTH);

    const sum = (arr, type) =>
      arr.filter((t) => t.type === type).reduce((acc, t) => acc + t.amount, 0);

    const totalIncome   = sum(transactions, "income");
    const totalExpenses = sum(transactions, "expense");
    const thisIncome    = sum(thisTx, "income");
    const thisExpenses  = sum(thisTx, "expense");
    const prevIncome    = sum(prevTx, "income");
    const prevExpenses  = sum(prevTx, "expense");

    return {
      balance:      totalIncome - totalExpenses,
      totalIncome,
      totalExpenses,
      thisIncome,
      thisExpenses,
      incomeChange:  pctChange(thisIncome,   prevIncome),
      expenseChange: pctChange(thisExpenses, prevExpenses),
    };
  }, [transactions]);
}
