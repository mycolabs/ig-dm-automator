import { AppLayout } from '@/components/layout/AppLayout';

export default function SettingsPage() {
  return (
    <AppLayout>
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Instagram Integration
          </h3>
          <p className="text-gray-600 mb-4">
            Connect your Instagram account to enable automation.
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
            <p className="text-sm text-yellow-800">
              <strong>Coming Soon:</strong> Instagram OAuth integration will be
              available in a future update. For now, you can test flows with the
              webhook receiver.
            </p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

