import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useImagePreload } from './useImagePreload.js';

export function useTheme() {
  const [theme, setThemeState] = useState(() => {
    try {
      return localStorage.getItem('lakshya-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const activeReveal = useRef(null);
  const requestedTheme = useRef(theme);

  const commitTheme = useCallback((nextTheme, persist = true) => {
    requestedTheme.current = nextTheme;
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
        activeReveal.current?.skipTransition();
        commitTheme(event.newValue, false);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      activeReveal.current?.skipTransition();
    };
  }, [commitTheme]);

  const toggleTheme = useCallback((event) => {
    const nextTheme = requestedTheme.current === 'light' ? 'dark' : 'light';
    const root = document.documentElement;
    activeReveal.current?.skipTransition();
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      commitTheme(nextTheme);
      return;
    }

    requestedTheme.current = nextTheme;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty('--reveal-origin', x + 'px ' + y + 'px');
    root.style.setProperty('--reveal-radius', radius + 'px');
    root.classList.add('theme-reveal');

    const transition = document.startViewTransition(() => {
      if (activeReveal.current === transition && requestedTheme.current === nextTheme) {
        flushSync(() => commitTheme(nextTheme));
      }
    });
    activeReveal.current = transition;
    function finish() {
      if (activeReveal.current !== transition) return;
      activeReveal.current = null;
      root.classList.remove('theme-reveal');
      root.style.removeProperty('--reveal-origin');
      root.style.removeProperty('--reveal-radius');
    }
    transition.finished.then(finish, finish);
  }, [commitTheme]);

  return { theme, toggleTheme };
}
