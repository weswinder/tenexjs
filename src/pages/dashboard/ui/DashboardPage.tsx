import { useAuth } from '@/shared/lib';
import { Header, Footer, Card, CardHeader, CardTitle, CardContent, Button } from '@/shared/ui';
import { Link } from 'react-router-dom';
import { Settings, CreditCard, User } from 'lucide-react';

export function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-te-base dark:bg-te-base-dark">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-te-black dark:text-te-white font-mono">
            Welcome back, {user?.name || user?.email}!
          </h1>
          <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mt-2">
            Your dashboard is ready. Start building something amazing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center font-mono">
                <User className="w-5 h-5 mr-2 text-te-black dark:text-te-white" />
                Profile Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
                Update your profile information and preferences.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link to="/settings">
                  Manage Profile
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center font-mono">
                <Settings className="w-5 h-5 mr-2 text-te-black dark:text-te-white" />
                General Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
                Configure your account settings and notifications.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link to="/settings">
                  View Settings
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center font-mono">
                <CreditCard className="w-5 h-5 mr-2 text-te-black dark:text-te-white" />
                Billing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
                Manage your subscription and billing information.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link to="/pricing">
                  View Pricing
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle className="font-mono">Getting Started</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose dark:prose-invert max-w-none font-mono">
                <p>Welcome to your new Tenex application! Here's what you can do:</p>
                <ul>
                  <li>🎨 Customize your profile in the settings page</li>
                  <li>💳 Set up billing and choose a plan that fits your needs</li>
                  <li>🔧 Start building your features using the established patterns</li>
                  <li>📚 Check out the documentation for best practices</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}