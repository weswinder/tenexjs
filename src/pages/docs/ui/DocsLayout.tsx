import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Header, Footer } from '@/shared/ui';
import { ArrowLeft, Book, Zap, Shield, Database, Rocket, Settings } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface DocsLayoutProps {
  children: ReactNode;
}

const docsNavItems = [
  { 
    href: '/docs', 
    label: 'Getting Started', 
    icon: <Book className="w-4 h-4" />,
    exact: true 
  },
  { 
    href: '/docs/architecture', 
    label: 'Architecture', 
    icon: <Zap className="w-4 h-4" />
  },
  { 
    href: '/docs/authentication', 
    label: 'Authentication', 
    icon: <Shield className="w-4 h-4" />
  },
  { 
    href: '/docs/convex', 
    label: 'Convex Backend', 
    icon: <Database className="w-4 h-4" />
  },
  { 
    href: '/docs/deployment', 
    label: 'Deployment', 
    icon: <Rocket className="w-4 h-4" />
  },
  { 
    href: '/docs/configuration', 
    label: 'Configuration', 
    icon: <Settings className="w-4 h-4" />
  },
];

export function DocsLayout({ children }: DocsLayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-te-base dark:bg-te-base-dark">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Link 
              to="/"
              className="flex items-center text-te-gray-600 dark:text-te-gray-400 hover:text-te-red transition-colors font-mono mr-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-te-black dark:text-te-white font-mono">
            Documentation
          </h1>
          <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mt-2">
            Complete guide to using the tenex boilerplate.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <nav className="lg:w-64 flex-shrink-0">
            <div className="bg-white dark:bg-te-gray-900 rounded-lg border border-te-gray-200 dark:border-te-gray-800 p-4 sticky top-24">
              <ul className="space-y-2">
                {docsNavItems.map((item) => {
                  const isActive = item.exact 
                    ? location.pathname === item.href
                    : location.pathname.startsWith(item.href);
                  
                  return (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        className={cn(
                          'flex items-center px-3 py-2 rounded-md text-sm font-mono transition-colors',
                          isActive
                            ? 'bg-te-red text-white'
                            : 'text-te-gray-600 dark:text-te-gray-400 hover:bg-te-gray-100 dark:hover:bg-te-gray-800 hover:text-te-black dark:hover:text-te-white'
                        )}
                      >
                        <span className={cn(
                          'mr-3',
                          isActive ? 'text-white' : 'text-te-red'
                        )}>
                          {item.icon}
                        </span>
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>

          <div className="flex-1">
            <div className="bg-white dark:bg-te-gray-900 rounded-lg border border-te-gray-200 dark:border-te-gray-800 p-8">
              {children}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}