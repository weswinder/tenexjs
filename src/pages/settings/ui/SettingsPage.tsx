import { Routes, Route, Navigate } from 'react-router-dom';
import { SettingsLayout } from './SettingsLayout';
import { GeneralSettings } from './GeneralSettings';
import { ProfileSettings } from './ProfileSettings';
import { BillingSettings } from './BillingSettings';

export function SettingsPage() {
  return (
    <SettingsLayout>
      <Routes>
        <Route path="/" element={<GeneralSettings />} />
        <Route path="/profile" element={<ProfileSettings />} />
        <Route path="/billing" element={<BillingSettings />} />
        <Route path="*" element={<Navigate to="/settings" replace />} />
      </Routes>
    </SettingsLayout>
  );
}