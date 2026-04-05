import { Sun, Moon } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";

const VIEW_TITLES = {
  dashboard:    "Dashboard",
  transactions: "Transactions",
  insights:     "Insights",
};

export function TopBar() {
  const { state, dispatch } = useApp();
  const t = useTheme();

  const selectStyle = {
    background:   t.card,
    border:       `1px solid ${t.border}`,
    borderRadius: 10,
    padding:      "8px 12px",
    color:        t.text,
    fontSize:     13,
    cursor:       "pointer",
    outline:      "none",
    fontFamily:   "inherit",
  };

  return (
    <header
      style={{
        position:        "sticky",
        top:             0,
        background:      `${t.bg}EE`,
        backdropFilter:  "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom:    `1px solid ${t.border}`,
        padding:         "14px 24px",
        display:         "flex",
        alignItems:      "center",
        justifyContent:  "space-between",
        zIndex:          40,
      }}
    >
      {/* Page title */}
      <div>
        <h1 style={{ color: t.text, fontSize: 19, fontWeight: 800, margin: 0 }}>
          {VIEW_TITLES[state.view]}
        </h1>
        <p style={{ color: t.sub, fontSize: 12, margin: "2px 0 0" }}>
          Sunday, 5 April 2025
        </p>
      </div>

      {/* Right controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        {state.role === "viewer" && (
          <span
            style={{
              background:   t.hover,
              border:       `1px solid ${t.border}`,
              borderRadius: 8,
              padding:      "5px 10px",
              fontSize:     12,
              color:        t.sub,
              fontWeight:   600,
            }}
          >
            Read-only mode
          </span>
        )}

        {/* Role switcher */}
        <select
          value={state.role}
          onChange={(e) => dispatch({ type: "SET_ROLE", payload: e.target.value })}
          style={selectStyle}
        >
          <option value="admin">👑 Admin</option>
          <option value="viewer">👁 Viewer</option>
        </select>

        {/* Dark/light toggle */}
        <button
          onClick={() => dispatch({ type: "TOGGLE_DARK" })}
          style={{
            ...selectStyle,
            padding: 9,
            display: "flex",
            alignItems: "center",
          }}
          aria-label="Toggle theme"
        >
          {state.dark
            ? <Sun  size={15} color={t.sub} />
            : <Moon size={15} color={t.sub} />
          }
        </button>
      </div>
    </header>
  );
}
