import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/shared/lib';
import { Button } from '../components';
import { ThemeSwitch } from './ThemeSwitch';
import { AuthModal } from '../auth';

export function Header() {
  const { isAuthenticated, user, signOut } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <>
      <header className="border-b border-te-gray-200 dark:border-te-gray-800 bg-te-base dark:bg-te-base-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link 
                to="/" 
                className="text-xl font-bold text-te-black dark:text-te-white font-mono hover:opacity-80 transition-opacity"
              >
                tenex.sh
              </Link>
            </div>

            <nav className="flex items-center space-x-4">
              <ThemeSwitch />
              {isAuthenticated ? (
                <>
                  <span className="text-sm text-te-gray-600 dark:text-te-gray-400">
                    {user?.name || user?.email}
                  </span>
                  <Button variant="outline" size="sm" onClick={signOut}>
                    Sign Out
                  </Button>
                </>
              ) : (
                <Button size="sm" onClick={() => setShowAuthModal(true)}>
                  Sign In
                </Button>
              )}
            </nav>
          </div>
        </div>
      </header>

      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultMode="login"
      />
    </>
  );
}