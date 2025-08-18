import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/shared/lib';
import { 
  LandingPage,
  DashboardPage,
  SettingsPage,
  PricingPage,
  DocsPage,
  ArchitecturePage,
  AuthenticationPage,
  ConvexPage,
  DeploymentPage,
  ConfigurationPage
} from '@/pages';

function RedirectToLanding() {
  return <Navigate to="/" replace />;
}

function AuthenticatedApp() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/settings/*" element={<SettingsPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/docs/architecture" element={<ArchitecturePage />} />
        <Route path="/docs/authentication" element={<AuthenticationPage />} />
        <Route path="/docs/convex" element={<ConvexPage />} />
        <Route path="/docs/deployment" element={<DeploymentPage />} />
        <Route path="/docs/configuration" element={<ConfigurationPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </div>
  );
}

function UnauthenticatedApp() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/docs/architecture" element={<ArchitecturePage />} />
        <Route path="/docs/authentication" element={<AuthenticationPage />} />
        <Route path="/docs/convex" element={<ConvexPage />} />
        <Route path="/docs/deployment" element={<DeploymentPage />} />
        <Route path="/docs/configuration" element={<ConfigurationPage />} />
        <Route path="*" element={<RedirectToLanding />} />
      </Routes>
    </div>
  );
}

export function AppRouter() {
  const { isAuthenticated } = useAuth();

  return (
    <main>
      {isAuthenticated ? <AuthenticatedApp /> : <UnauthenticatedApp />}
    </main>
  );
}