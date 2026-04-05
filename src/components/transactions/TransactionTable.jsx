import { Edit2, Trash2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { useFilteredTransactions } from "../../hooks/useFilteredTransactions";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { CategoryDot } from "../ui/CategoryDot";
import { EmptyState } from "../ui/EmptyState";

export function TransactionTable({ onEdit }) {
  const { state, dispatch } = useApp();
  const t        = useTheme();
  const isAdmin  = state.role === "admin";
  const filtered = useFilteredTransactions(state.transactions, state.filters);

  const handleDelete = (id) => {
    if (window.confirm("Delete this transaction? This cannot be undone.")) {
      dispatch({ type: "DELETE_TRANSACTION", payload: id });
    }
  };

  if (filtered.length === 0) {
    return (
      <Card style={{ padding: 0 }}>
        <EmptyState
          icon="🔍"
          title="No transactions found"
          description="Try adjusting your filters or search term."
        />
      </Card>
    );
  }

  return (
    <Card style={{ padding: 0, overflow: "hidden" }}>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${t.border}` }}>
              {["Date", "Description", "Category", "Type", "Amount", isAdmin && "Actions"]
                .filter(Boolean)
                .map((h) => (
                  <th
                    key={h}
                    style={{
                      padding:       "13px 18px",
                      textAlign:     "left",
                      color:         t.sub,
                      fontSize:      11,
                      fontWeight:    700,
                      textTransform: "uppercase",
                      letterSpacing: 0.6,
                      whiteSpace:    "nowrap",
                      background:    t.card,
                    }}
                  >
                    {h}
                  </th>
                ))}
            </tr>
          </thead>

          <tbody>
            {filtered.map((tx) => (
              <tr
                key={tx.id}
                style={{ borderBottom: `1px solid ${t.border}`, transition: "background .12s" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = t.hover)}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <td style={{ padding: "13px 18px", color: t.sub, fontSize: 13, whiteSpace: "nowrap" }}>
                  {formatDate(tx.date)}
                </td>
                <td style={{ padding: "13px 18px", color: t.text, fontSize: 14, fontWeight: 600 }}>
                  {tx.description}
                </td>
                <td style={{ padding: "13px 18px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <CategoryDot category={tx.category} />
                    <span style={{ color: t.sub, fontSize: 13 }}>{tx.category}</span>
                  </span>
                </td>
                <td style={{ padding: "13px 18px" }}>
                  <Badge type={tx.type} />
                </td>
                <td
                  style={{
                    padding:    "13px 18px",
                    fontFamily: "JetBrains Mono, monospace",
                    fontWeight: 700,
                    fontSize:   14,
                    color:      tx.type === "income" ? t.accent : t.danger,
                    whiteSpace: "nowrap",
                  }}
                >
                  {tx.type === "income" ? "+" : "−"}
                  {formatCurrency(tx.amount)}
                </td>

                {isAdmin && (
                  <td style={{ padding: "13px 18px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        onClick={() => onEdit(tx)}
                        title="Edit"
                        style={{
                          background:   t.hover,
                          border:       `1px solid ${t.border}`,
                          borderRadius: 7,
                          padding:      7,
                          cursor:       "pointer",
                          display:      "flex",
                        }}
                      >
                        <Edit2 size={12} color={t.sub} />
                      </button>
                      <button
                        onClick={() => handleDelete(tx.id)}
                        title="Delete"
                        style={{
                          background:   t.dangerFade,
                          border:       "none",
                          borderRadius: 7,
                          padding:      7,
                          cursor:       "pointer",
                          display:      "flex",
                        }}
                      >
                        <Trash2 size={12} color={t.danger} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
