import { useCallback, useEffect, useState } from 'react';
import { useImagePreload } from './useImagePreload.js';

export function useTheme() {
  const [theme, setThemeState] = useState(() => {
    try {
      return localStorage.getItem('lakshya-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const commitTheme = useCallback((nextTheme, persist = true) => {
    setThemeState(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', nextTheme === 'dark' ? '#071936' : '#eaf1ff');
    }
    if (persist) {
      try {
        localStorage.setItem('lakshya-theme', nextTheme);
      } catch {
        // The switch still works if browser storage is unavailable.
      }
    }
  }, []);

  useImagePreload();

  // Keep other tabs in sync with the saved theme.
  useEffect(() => {
    commitTheme(theme, false);
    const onStorage = (event) => {
      if (
        event.key === 'lakshya-theme' &&
        (event.newValue === 'dark' || event.newValue === 'light')
      ) {
        commitTheme(event.newValue, false);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
    };
  }, [commitTheme]);

  const toggleTheme = useCallback(() => {
    const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    commitTheme(nextTheme);
  }, [commitTheme]);

  return { theme, toggleTheme };
}
