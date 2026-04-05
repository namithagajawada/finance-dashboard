import { createContext, useContext, useReducer, useEffect } from "react";
import mockTransactions from "../data/mockTransactions";
import { STORAGE_KEY } from "../constants";

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState = {
  transactions: mockTransactions,
  role:         "admin",          // "admin" | "viewer"
  dark:         true,
  view:         "dashboard",      // "dashboard" | "transactions" | "insights"
  filters: {
    search:   "",
    category: "all",
    type:     "all",              // "all" | "income" | "expense"
    sort:     "date-desc",
  },
};

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state, { type, payload }) {
  switch (type) {
    case "SET_ROLE":
      return { ...state, role: payload };

    case "TOGGLE_DARK":
      return { ...state, dark: !state.dark };

    case "SET_VIEW":
      return { ...state, view: payload };

    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...payload } };

    case "RESET_FILTERS":
      return { ...state, filters: { ...initialState.filters } };

    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [
          { ...payload, id: "tx_" + Date.now() },
          ...state.transactions,
        ],
      };

    case "EDIT_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((tx) =>
          tx.id === payload.id ? payload : tx
        ),
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((tx) => tx.id !== payload),
      };

    case "HYDRATE":
      return { ...state, ...payload };

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load persisted data on mount
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (saved.transactions?.length) {
        dispatch({
          type:    "HYDRATE",
          payload: {
            transactions: saved.transactions,
            dark:         saved.dark  ?? true,
            role:         saved.role  ?? "admin",
          },
        });
      }
    } catch {
      // Ignore parse errors — use defaults
    }
  }, []);

  // Persist on every relevant state change
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        transactions: state.transactions,
        dark:         state.dark,
        role:         state.role,
      })
    );
  }, [state.transactions, state.dark, state.role]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// ─── Custom Hook ──────────────────────────────────────────────────────────────

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
