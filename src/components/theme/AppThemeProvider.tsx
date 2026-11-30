import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ThemeProvider, useTheme } from 'next-themes';
import { THEME_COLOR, THEME_STORAGE_KEY, isStaffPath } from '@/lib/theme';

/* The browser bar (the theme-color meta tags in index.html) follows the theme
   the page actually shows, so a visitor who picks Dark on a light phone does
   not get a cream bar over a dark page. */
function ThemeColorSync() {
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    const colour = resolvedTheme === 'dark' ? THEME_COLOR.dark : THEME_COLOR.light;
    document
      .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute('content', colour));
  }, [resolvedTheme]);
  return null;
}

/** Inside the Router: staff routes are forced light (phase 2 converts them). */
export function AppThemeProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      enableColorScheme
      disableTransitionOnChange
      storageKey={THEME_STORAGE_KEY}
      forcedTheme={isStaffPath(pathname) ? 'light' : undefined}
    >
      <ThemeColorSync />
      {children}
    </ThemeProvider>
  );
}
