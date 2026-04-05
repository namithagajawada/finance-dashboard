import { LayoutDashboard, Receipt, Lightbulb, Wallet, Shield, User } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { NAV_ITEMS } from "../../constants";

const NAV_ICONS = {
  dashboard:    LayoutDashboard,
  transactions: Receipt,
  insights:     Lightbulb,
};

// ─── Desktop Sidebar ──────────────────────────────────────────────────────────

export function Sidebar() {
  const { state, dispatch } = useApp();
  const t = useTheme();

  const navigate = (view) => dispatch({ type: "SET_VIEW", payload: view });

  return (
    <aside
      style={{
        position:   "fixed",
        left:       0,
        top:        0,
        bottom:     0,
        width:      236,
        background: t.sidebar,
        borderRight: `1px solid ${t.border}`,
        display:    "flex",
        flexDirection: "column",
        zIndex:     50,
        overflowY:  "auto",
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding:      "22px 18px",
          borderBottom: `1px solid ${t.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width:        34,
              height:       34,
              borderRadius: 9,
              background:   t.accent,
              display:      "flex",
              alignItems:   "center",
              justifyContent: "center",
              flexShrink:   0,
            }}
          >
            <Wallet size={16} color="#fff" />
          </div>
          <div>
            <div style={{ color: t.text, fontSize: 15, fontWeight: 800, lineHeight: 1.2 }}>
              FinanceIQ
            </div>
            <div style={{ color: t.sub, fontSize: 11 }}>Personal Dashboard</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ padding: "14px 10px", flex: 1 }}>
        <div
          style={{
            color:          t.muted,
            fontSize:       10,
            fontWeight:     700,
            textTransform:  "uppercase",
            letterSpacing:  1.2,
            padding:        "0 8px",
            marginBottom:   10,
          }}
        >
          Menu
        </div>

        {NAV_ITEMS.map(({ id, label }) => {
          const Icon   = NAV_ICONS[id];
          const active = state.view === id;

          return (
            <button
              key={id}
              onClick={() => navigate(id)}
              style={{
                width:        "100%",
                display:      "flex",
                alignItems:   "center",
                gap:          11,
                padding:      "10px 12px",
                borderRadius: 10,
                border:       "none",
                cursor:       "pointer",
                marginBottom: 2,
                textAlign:    "left",
                transition:   "all .15s",
                background:   active ? t.accentFade : "transparent",
                color:        active ? t.accent     : t.sub,
                fontWeight:   active ? 700           : 400,
                fontFamily:   "inherit",
                fontSize:     14,
              }}
            >
              <Icon size={17} />
              <span>{label}</span>
              {active && (
                <span
                  style={{
                    marginLeft:   "auto",
                    width:        5,
                    height:       5,
                    borderRadius: "50%",
                    background:   t.accent,
                  }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Role indicator */}
      <div style={{ padding: "14px 18px", borderTop: `1px solid ${t.border}` }}>
        <div
          style={{
            display:      "flex",
            alignItems:   "center",
            gap:          10,
            padding:      "10px 12px",
            background:   t.hover,
            borderRadius: 10,
          }}
        >
          <div
            style={{
              width:          30,
              height:         30,
              borderRadius:   "50%",
              background:     state.role === "admin" ? t.accentFade : t.hover,
              display:        "flex",
              alignItems:     "center",
              justifyContent: "center",
              flexShrink:     0,
            }}
          >
            {state.role === "admin"
              ? <Shield size={13} color={t.accent} />
              : <User   size={13} color={t.sub}    />
            }
          </div>
          <div>
            <div style={{ color: t.text, fontSize: 13, fontWeight: 700, textTransform: "capitalize" }}>
              {state.role}
            </div>
            <div style={{ color: t.sub, fontSize: 11 }}>
              {state.role === "admin" ? "Full access" : "View only"}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── Mobile Bottom Tab Bar ────────────────────────────────────────────────────

export function BottomNav() {
  const { state, dispatch } = useApp();
  const t = useTheme();

  const navigate = (view) => dispatch({ type: "SET_VIEW", payload: view });

  return (
    <nav
      style={{
        position:     "fixed",
        bottom:       0,
        left:         0,
        right:        0,
        background:   t.sidebar,
        borderTop:    `1px solid ${t.border}`,
        display:      "flex",
        zIndex:       100,
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      {NAV_ITEMS.map(({ id, label }) => {
        const Icon   = NAV_ICONS[id];
        const active = state.view === id;

        return (
          <button
            key={id}
            onClick={() => navigate(id)}
            style={{
              flex:          1,
              display:       "flex",
              flexDirection: "column",
              alignItems:    "center",
              gap:           3,
              padding:       "10px 0",
              background:    "none",
              border:        "none",
              cursor:        "pointer",
              color:         active ? t.accent : t.sub,
              fontFamily:    "inherit",
              transition:    "color .15s",
            }}
          >
            <Icon size={19} />
            <span style={{ fontSize: 10, fontWeight: 600 }}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
