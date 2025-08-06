import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-te-gray-200 dark:border-te-gray-800 bg-te-base dark:bg-te-base-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-te-gray-600 dark:text-te-gray-400 font-mono">
            © 2024 Tenex. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6">
            <Link 
              to="/pricing" 
              className="text-sm text-te-gray-600 dark:text-te-gray-400 hover:text-te-black dark:te-white transition-colors font-mono"
            >
              Pricing
            </Link>
            <a 
              href="/terms" 
              className="text-sm text-te-gray-600 dark:text-te-gray-400 hover:text-te-black dark:te-white transition-colors font-mono"
            >
              Terms
            </a>
            <a 
              href="/privacy" 
              className="text-sm text-te-gray-600 dark:text-te-gray-400 hover:text-te-black dark:te-white transition-colors font-mono"
            >
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}