import DashboardLayout from "../components/layout/DashboardLayout";
import StatsCards from "../components/dashboard/StatsCards";
import AlertsPanel from "../components/dashboard/AlertsPanel";
import RecommendationBox from "../components/dashboard/RecommendationBox";
import ActivityTimeline from "../components/dashboard/ActivityTimeline";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <StatsCards />
      <AlertsPanel />
      <RecommendationBox />
      <ActivityTimeline />
    </DashboardLayout>
  );
}
