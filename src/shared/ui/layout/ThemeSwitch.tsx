import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '@/app/providers';

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setTheme('light')}
        className={`p-2 rounded-md transition-colors ${
          theme === 'light'
            ? 'bg-te-black text-te-white dark:bg-te-white dark:text-te-black'
            : 'hover:bg-te-gray-100 dark:hover:bg-te-gray-800'
        }`}
        title="Light mode"
      >
        <Sun className="h-4 w-4" />
      </button>
      <button
        onClick={() => setTheme('dark')}
        className={`p-2 rounded-md transition-colors ${
          theme === 'dark'
            ? 'bg-te-black text-te-white dark:bg-te-white dark:text-te-black'
            : 'hover:bg-te-gray-100 dark:hover:bg-te-gray-800'
        }`}
        title="Dark mode"
      >
        <Moon className="h-4 w-4" />
      </button>
      <button
        onClick={() => setTheme('system')}
        className={`p-2 rounded-md transition-colors ${
          theme === 'system'
            ? 'bg-te-black text-te-white dark:bg-te-white dark:text-te-black'
            : 'hover:bg-te-gray-100 dark:hover:bg-te-gray-800'
        }`}
        title="System preference"
      >
        <Monitor className="h-4 w-4" />
      </button>
    </div>
  );
}