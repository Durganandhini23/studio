import ScheduleManager from '@/components/dashboard/schedule-manager';

export default function SchedulesPage() {
  return (
    <div className="p-4 pt-6 md:p-8">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Schedules</h1>
      <ScheduleManager />
    </div>
  );
}
