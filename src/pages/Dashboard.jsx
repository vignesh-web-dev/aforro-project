import TodaysSales from "../components/dashboard/TodaysSales";
import VisitorInsights from "../components/dashboard/VisitorInsights";
import TotalRevenue from "../components/dashboard/TotalRevenue";
import CustomerSatisfaction from "../components/dashboard/CustomerSatisfaction";
import TargetVsReality from "../components/dashboard/TargetVsReality";
import TopProducts from "../components/dashboard/TopProducts";
import SalesMapping from "../components/dashboard/SalesMapping";
import VolumeVsService from "../components/dashboard/VolumeVsService";

function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex gap-6">
        <TodaysSales />
        <VisitorInsights />
      </div>
      <div className="flex gap-6">
        <TotalRevenue />
        <CustomerSatisfaction />
        <TargetVsReality />
      </div>
      <div className="flex gap-6">
        <TopProducts />
        <SalesMapping />
        <VolumeVsService />
      </div>
    </div>
  );
}

export default Dashboard;
