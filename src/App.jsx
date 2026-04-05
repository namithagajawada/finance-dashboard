import { useEffect, useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { useTheme } from "./hooks/useTheme";
import { Sidebar, BottomNav } from "./components/layout/Sidebar";
import { TopBar } from "./components/layout/TopBar";
import { Dashboard }    from "./views/Dashboard";
import { Transactions } from "./views/Transactions";
import { Insights }     from "./views/Insights";

const VIEWS = {
  dashboard:    Dashboard,
  transactions: Transactions,
  insights:     Insights,
};

function AppShell() {
  const { state } = useApp();
  const t         = useTheme();
  const [mobile, setMobile] = useState(window.innerWidth < 768);

  // Track viewport width for responsive layout
  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const View = VIEWS[state.view];

  return (
    <div
      style={{
        background:  t.bg,
        minHeight:   "100vh",
        fontFamily:  "'Sora', sans-serif",
        color:       t.text,
        transition:  "background .3s, color .3s",
      }}
    >
      {!mobile && <Sidebar />}

      {/* Main content area — offset by sidebar width on desktop */}
      <div
        style={{
          marginLeft:    mobile ? 0 : 236,
          minHeight:     "100vh",
          display:       "flex",
          flexDirection: "column",
        }}
      >
        <TopBar />

        <main
          style={{
            flex:    1,
            padding: mobile ? "20px 14px 90px" : "24px 26px",
          }}
        >
          {/* key prop forces remount + re-animation on view switch */}
          <View key={state.view} />
        </main>
      </div>

      {mobile && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
