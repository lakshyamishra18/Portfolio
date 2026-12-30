import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useImagePreload } from './useImagePreload.js';
import { animateReveal } from './themeAnimation.js';

export function useTheme() {
  const [theme, setThemeState] = useState(() => {
    try {
      return localStorage.getItem('lakshya-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [themeSwitching, setThemeSwitching] = useState(false);

  const pulseTimer = useRef(null);
  const activeViewTransitionRef = useRef(null);
  const activeThemeAnimRef = useRef(null);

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
      clearTimeout(pulseTimer.current);
      activeViewTransitionRef.current?.skipTransition?.();
      activeThemeAnimRef.current?.cancel();
    };
  }, [commitTheme]);

  const toggleTheme = useCallback(
    (clickEvent) => {
      const currentDomTheme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      const nextTheme = currentDomTheme === 'dark' ? 'light' : 'dark';

      const button = clickEvent?.currentTarget;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      clearTimeout(pulseTimer.current);
      activeThemeAnimRef.current?.cancel();
      activeThemeAnimRef.current = null;
      activeViewTransitionRef.current?.skipTransition?.();
      activeViewTransitionRef.current = null;

      if (!document.startViewTransition || prefersReducedMotion) {
        commitTheme(nextTheme, true);
        setThemeSwitching(true);
        pulseTimer.current = window.setTimeout(() => setThemeSwitching(false), 420);
        return;
      }

      const isToDark = nextTheme === 'dark';
      document.documentElement.classList.add('is-view-transitioning');
      document.documentElement.dataset.themeTransition = isToDark ? 'to-dark' : 'to-light';

      let transition;
      try {
        transition = document.startViewTransition(() => {
          flushSync(() => {
            commitTheme(nextTheme, true);
            setThemeSwitching(true);
          });
        });
        activeViewTransitionRef.current = transition;
      } catch {
        document.documentElement.classList.remove('is-view-transitioning');
        delete document.documentElement.dataset.themeTransition;
        commitTheme(nextTheme, true);
        setThemeSwitching(false);
        return;
      }

      transition.ready
        .then(() => {
          if (activeViewTransitionRef.current === transition) {
            activeThemeAnimRef.current = animateReveal(button, isToDark);
          }
        })
        .catch(() => {
          // A second click can interrupt the transition before it starts.
        });

      function finish() {
        if (activeViewTransitionRef.current !== transition) return;
        activeThemeAnimRef.current?.cancel();
        activeThemeAnimRef.current = null;
        activeViewTransitionRef.current = null;
        document.documentElement.classList.remove('is-view-transitioning');
        delete document.documentElement.dataset.themeTransition;
        setThemeSwitching(false);
      }

      transition.finished.then(finish, finish);
    },
    [commitTheme],
  );

  return { theme, themeSwitching, toggleTheme };
}
