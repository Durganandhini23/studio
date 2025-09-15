import OccupancyCard from '@/components/dashboard/occupancy-card';
import DeviceControlCard from '@/components/dashboard/device-control-card';
import EnergyUsageChart from '@/components/dashboard/energy-usage-chart';
import NotificationPanel from '@/components/dashboard/notification-panel';
import AnalyticsSection from '@/components/dashboard/analytics-section';

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <OccupancyCard />
        <DeviceControlCard />
        <NotificationPanel />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-12 lg:col-span-4">
            <EnergyUsageChart />
        </div>
        <div className="col-span-12 lg:col-span-3">
           <AnalyticsSection />
        </div>
      </div>
    </div>
  );
}