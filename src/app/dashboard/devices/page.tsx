import DeviceManager from '@/components/dashboard/device-manager';

export default function DevicesPage() {
  return (
    <div className="p-4 pt-6 md:p-8">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Devices</h1>
      <DeviceManager />
    </div>
  );
}
