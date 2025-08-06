import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';

type Theme = 'light' | 'dark' | 'system';
type Resolved = 'light' | 'dark';

type ThemeContextType = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  resolvedTheme: Resolved;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const preferDarkQuery = '(prefers-color-scheme: dark)';

const resolve = (theme: Theme): Resolved =>
  theme === 'system'
    ? window.matchMedia(preferDarkQuery).matches
      ? 'dark'
      : 'light'
    : theme;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  /* ----- 1.  initial states come from localStorage / system  ----- */
  const [theme, _setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'system'; // SSR
    return (localStorage.getItem('theme') as Theme) ?? 'system';
  });
  const [resolvedTheme, setResolvedTheme] = useState<Resolved>(() => resolve(theme));

  /* ----- 2.  update both states synchronously on user toggle  ----- */
  const setTheme = (t: Theme) => {
    _setTheme(t);
    localStorage.setItem('theme', t);
    setResolvedTheme(resolve(t));             // ← prevents the flash
  };

  /* ----- 3.  follow OS changes only when theme === 'system' ------ */
  useEffect(() => {
    if (theme !== 'system') return;
    const mql = window.matchMedia(preferDarkQuery);
    const handle = () => setResolvedTheme(mql.matches ? 'dark' : 'light');
    mql.addEventListener('change', handle);
    return () => mql.removeEventListener('change', handle);
  }, [theme]);

  /* ----- 4.  write class before paint  --------------------------- */
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(resolvedTheme);
  }, [resolvedTheme]);

  /* ----- 5.  context value  ------------------------------------- */
  const value = { theme, setTheme, resolvedTheme };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}