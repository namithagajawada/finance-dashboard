import { X } from "lucide-react";
import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "../../constants";

export function TxModal({ transaction, onClose }) {
  const { dispatch } = useApp();
  const t      = useTheme();
  const isEdit = !!transaction?.id;

  const [form, setForm] = useState({
    description: transaction?.description || "",
    amount:      transaction?.amount      || "",
    type:        transaction?.type        || "expense",
    category:    transaction?.category    || "Food & Dining",
    date:        transaction?.date        || "2025-04-05",
  });

  const categories =
    form.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const patch = (key, val) => {
    if (key === "type") {
      setForm((f) => ({
        ...f,
        type:     val,
        category: val === "income" ? "Salary" : "Food & Dining",
      }));
    } else {
      setForm((f) => ({ ...f, [key]: val }));
    }
  };

  const handleSubmit = () => {
    if (!form.description.trim() || !form.amount || !form.date) return;
    dispatch({
      type:    isEdit ? "EDIT_TRANSACTION" : "ADD_TRANSACTION",
      payload: { ...form, amount: Number(form.amount), id: transaction?.id },
    });
    onClose();
  };

  const inputStyle = {
    width:        "100%",
    background:   t.hover,
    border:       `1px solid ${t.border}`,
    borderRadius: 10,
    padding:      "10px 14px",
    color:        t.text,
    fontSize:     14,
    outline:      "none",
    fontFamily:   "inherit",
    boxSizing:    "border-box",
  };

  const labelStyle = {
    color:         t.sub,
    fontSize:      13,
    fontWeight:    500,
    marginBottom:  6,
    display:       "block",
  };

  return (
    <div
      style={{
        position:       "fixed",
        inset:          0,
        background:     "rgba(0,0,0,.65)",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        zIndex:         1000,
        backdropFilter: "blur(6px)",
        padding:        "0 16px",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="anim-scaleIn"
        style={{
          background:   t.card,
          border:       `1px solid ${t.border}`,
          borderRadius: 20,
          padding:      32,
          width:        "100%",
          maxWidth:     450,
        }}
      >
        {/* Header */}
        <div
          style={{
            display:        "flex",
            justifyContent: "space-between",
            alignItems:     "center",
            marginBottom:   22,
          }}
        >
          <h2 style={{ color: t.text, fontSize: 19, fontWeight: 700, margin: 0 }}>
            {isEdit ? "Edit Transaction" : "New Transaction"}
          </h2>
          <button
            onClick={onClose}
            style={{
              background:   t.hover,
              border:       "none",
              borderRadius: 8,
              padding:      6,
              cursor:       "pointer",
              display:      "flex",
            }}
          >
            <X size={16} color={t.sub} />
          </button>
        </div>

        {/* Type toggle */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {["expense", "income"].map((tp) => (
            <button
              key={tp}
              onClick={() => patch("type", tp)}
              style={{
                flex:          1,
                padding:       "10px 0",
                borderRadius:  10,
                border:        "none",
                cursor:        "pointer",
                fontWeight:    600,
                fontSize:      14,
                textTransform: "capitalize",
                fontFamily:    "inherit",
                transition:    "all .2s",
                background:
                  form.type === tp
                    ? tp === "income" ? t.accent : t.danger
                    : t.hover,
                color: form.type === tp ? "#fff" : t.sub,
              }}
            >
              {tp}
            </button>
          ))}
        </div>

        {/* Form fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={labelStyle}>Description</label>
            <input
              style={inputStyle}
              value={form.description}
              onChange={(e) => patch("description", e.target.value)}
              placeholder="What was this for?"
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={labelStyle}>Amount (₹)</label>
              <input
                type="number"
                min="0"
                style={inputStyle}
                value={form.amount}
                onChange={(e) => patch("amount", e.target.value)}
                placeholder="0"
              />
            </div>
            <div>
              <label style={labelStyle}>Date</label>
              <input
                type="date"
                style={inputStyle}
                value={form.date}
                onChange={(e) => patch("date", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Category</label>
            <select
              style={inputStyle}
              value={form.category}
              onChange={(e) => patch("category", e.target.value)}
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
          <button
            onClick={onClose}
            style={{
              flex:         1,
              padding:      "11px 0",
              border:       `1px solid ${t.border}`,
              borderRadius: 12,
              background:   "transparent",
              color:        t.sub,
              cursor:       "pointer",
              fontWeight:   600,
              fontFamily:   "inherit",
              fontSize:     14,
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{
              flex:         2,
              padding:      "11px 0",
              border:       "none",
              borderRadius: 12,
              background:   t.accent,
              color:        "#fff",
              cursor:       "pointer",
              fontWeight:   700,
              fontFamily:   "inherit",
              fontSize:     15,
            }}
          >
            {isEdit ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
