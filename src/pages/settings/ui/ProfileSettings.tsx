import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button, Input } from '@/shared/ui';
import { useAuth } from '@/shared/lib';

export function ProfileSettings() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [website, setWebsite] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      // Implementation would go here
      console.log('Saving profile:', {
        name,
        bio,
        company,
        location,
        website,
      });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-mono">Profile Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
                Full Name
              </label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="font-mono"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
                Company
              </label>
              <Input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Your company"
                className="font-mono"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
                Location
              </label>
              <Input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, Country"
                className="font-mono"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
                Website
              </label>
              <Input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://your-website.com"
                className="font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
              Bio
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell us about yourself..."
              rows={4}
              className="w-full px-3 py-2 border border-te-gray-300 dark:border-te-gray-700 rounded-md bg-white dark:bg-te-gray-800 text-te-black dark:text-te-white font-mono resize-none"
            />
          </div>

          <div className="pt-4">
            <Button
              onClick={handleSaveProfile}
              disabled={loading}
              className="font-mono"
            >
              {loading ? 'Saving...' : 'Save Profile'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-mono">Account Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border border-te-red/20 rounded-md p-4">
            <h3 className="text-sm font-semibold text-te-red font-mono mb-2">
              Danger Zone
            </h3>
            <p className="text-sm text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              These actions cannot be undone. Please proceed with caution.
            </p>
            <Button variant="destructive" size="sm" className="font-mono">
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}