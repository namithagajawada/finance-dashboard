import { useState } from "react";
import { Plus, Download } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useTheme } from "../hooks/useTheme";
import { useFilteredTransactions } from "../hooks/useFilteredTransactions";
import { FilterBar } from "../components/transactions/FilterBar";
import { TransactionTable } from "../components/transactions/TransactionTable";
import { TxModal } from "../components/transactions/TxModal";
import { exportToCSV, exportToJSON } from "../utils/exportCSV";

export function Transactions() {
  const { state } = useApp();
  const t         = useTheme();
  const isAdmin   = state.role === "admin";
  const filtered  = useFilteredTransactions(state.transactions, state.filters);

  // null = closed, "add" = new tx, or a tx object = edit mode
  const [modal, setModal] = useState(null);

  const btnStyle = {
    display:      "flex",
    alignItems:   "center",
    gap:          6,
    background:   t.card,
    border:       `1px solid ${t.border}`,
    borderRadius: 10,
    padding:      "8px 14px",
    color:        t.sub,
    cursor:       "pointer",
    fontSize:     13,
    fontWeight:   600,
    fontFamily:   "inherit",
    transition:   "background .15s",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Header */}
      <div
        style={{
          display:        "flex",
          justifyContent: "space-between",
          alignItems:     "flex-start",
          flexWrap:       "wrap",
          gap:            12,
        }}
      >
        <div>
          <h2 style={{ color: t.text, fontSize: 21, fontWeight: 700, margin: 0 }}>
            Transactions
          </h2>
          <p style={{ color: t.sub, fontSize: 13, margin: "4px 0 0" }}>
            {filtered.length} of {state.transactions.length} entries
          </p>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => exportToCSV(filtered)} style={btnStyle}>
            <Download size={14} /> Export CSV
          </button>
          <button onClick={() => exportToJSON(filtered)} style={btnStyle}>
            <Download size={14} /> Export JSON
          </button>

          {isAdmin && (
            <button
              onClick={() => setModal("add")}
              style={{
                display:      "flex",
                alignItems:   "center",
                gap:          6,
                background:   t.accent,
                border:       "none",
                borderRadius: 10,
                padding:      "8px 16px",
                color:        "#fff",
                cursor:       "pointer",
                fontSize:     13,
                fontWeight:   700,
                fontFamily:   "inherit",
              }}
            >
              <Plus size={14} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      <FilterBar />

      <TransactionTable onEdit={(tx) => setModal(tx)} />

      {modal && (
        <TxModal
          transaction={modal === "add" ? null : modal}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
