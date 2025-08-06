import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button, Input } from '@/shared/ui';
import { useAuth } from '@/shared/lib';
import { useTheme } from '@/app/providers';

export function GeneralSettings() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  const handleSavePreferences = () => {
    // Implementation would go here
    console.log('Saving preferences:', {
      emailNotifications,
      marketingEmails,
      theme,
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-mono">Account Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
              Email Address
            </label>
            <Input
              type="email"
              value={user?.email || ''}
              disabled
              className="font-mono"
            />
            <p className="text-xs text-te-gray-500 font-mono mt-1">
              Email address cannot be changed from this interface.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
              Display Name
            </label>
            <Input
              type="text"
              value={user?.name || ''}
              placeholder="Your display name"
              className="font-mono"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-mono">Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-2">
              Theme
            </label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as 'light' | 'dark' | 'system')}
              className="w-full px-3 py-2 border border-te-gray-300 dark:border-te-gray-700 rounded-md bg-white dark:bg-te-gray-800 text-te-black dark:text-te-white font-mono"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="email-notifications"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="rounded border-te-gray-300"
              />
              <label htmlFor="email-notifications" className="text-sm text-te-black dark:text-te-white font-mono">
                Email notifications
              </label>
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="marketing-emails"
                checked={marketingEmails}
                onChange={(e) => setMarketingEmails(e.target.checked)}
                className="rounded border-te-gray-300"
              />
              <label htmlFor="marketing-emails" className="text-sm text-te-black dark:text-te-white font-mono">
                Marketing emails
              </label>
            </div>
          </div>

          <div className="pt-4">
            <Button onClick={handleSavePreferences} className="font-mono">
              Save Preferences
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}