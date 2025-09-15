import SettingsForm from '@/components/dashboard/settings-form';

export default function SettingsPage() {
  return (
    <div className="p-4 pt-6 md:p-8">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Settings</h1>
      <SettingsForm />
    </div>
  );
}
