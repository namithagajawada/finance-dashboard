import { SummaryCards }  from "../components/dashboard/SummaryCards";
import { BalanceTrend }  from "../components/dashboard/BalanceTrend";
import { SpendingDonut } from "../components/dashboard/SpendingDonut";
import { RecentActivity } from "../components/dashboard/RecentActivity";

export function Dashboard() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <SummaryCards />

      <div
        style={{
          display:             "grid",
          gridTemplateColumns: "2fr 1fr",
          gap:                 14,
        }}
      >
        <BalanceTrend />
        <SpendingDonut />
      </div>

      <RecentActivity />
    </div>
  );
}
