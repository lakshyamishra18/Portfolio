import type React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { PROFILE_PORTRAIT_DARK, PROFILE_PORTRAIT_LIGHT } from '../data/portfolioData';
import type { ThemeMode } from '../types/portfolio';

/**
 * Manages Dark/Light theme persistence, idle asset pre-decoding,
 * and zero-flash directional Solar Dawn (expand) & Lunar Eclipse (contract)
 * View Transition animations.
 */
export function useThemeTransition() {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem('lakshya-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [themeSwitching, setThemeSwitching] = useState(false);

  const activeViewTransitionRef = useRef<{ skipTransition?: () => void } | null>(null);
  const activeThemeAnimRef = useRef<Animation | null>(null);

  const commitTheme = useCallback((nextTheme: ThemeMode, persist = true) => {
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
        // ignore storage errors
      }
    }
  }, []);

  // Pre-decode opposite portrait & project comparator images ONLY after window load + idle
  // so initial reload & immediate scrolling never compete for network or decode budget
  useEffect(() => {
    let idleId = 0;
    let timerId = 0;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const warmImages = () => {
      [
        PROFILE_PORTRAIT_DARK,
        PROFILE_PORTRAIT_LIGHT,
        '/assets/portfolio-full-dark.jpg',
        '/assets/portfolio-full-light.jpg',
      ].forEach((src) => {
        const preload = new Image();
        preload.decoding = 'async';
        preload.src = src;
        if (typeof preload.decode === 'function') {
          preload.decode().catch(() => {
            // ignore decode interruptions
          });
        }
      });
    };

    const scheduleWarm = () => {
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(warmImages, { timeout: 2200 });
      } else {
        timerId = window.setTimeout(warmImages, 1400);
      }
    };

    if (document.readyState === 'complete') {
      scheduleWarm();
      return () => {
        if (idleId) win.cancelIdleCallback?.(idleId);
        if (timerId) window.clearTimeout(timerId);
      };
    }

    window.addEventListener('load', scheduleWarm, { once: true });
    return () => {
      window.removeEventListener('load', scheduleWarm);
      if (idleId) win.cancelIdleCallback?.(idleId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  // Sync initial DOM theme & cross-tab localStorage updates
  useEffect(() => {
    commitTheme(theme, false);
    const onStorage = (event: StorageEvent) => {
      if (
        event.key === 'lakshya-theme' &&
        (event.newValue === 'dark' || event.newValue === 'light')
      ) {
        commitTheme(event.newValue, false);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [commitTheme]);

  const toggleThemeOpposite = useCallback(
    (clickEvent?: React.MouseEvent<HTMLButtonElement>) => {
      const currentDomTheme =
        document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      const nextTheme: ThemeMode = currentDomTheme === 'dark' ? 'light' : 'dark';

      const rect = clickEvent?.currentTarget.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 60;
      const y = rect ? rect.top + rect.height / 2 : 34;

      const docWithTransition = document as Document & {
        startViewTransition?: (callback: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
          skipTransition?: () => void;
        };
      };

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (activeThemeAnimRef.current) {
        try {
          activeThemeAnimRef.current.cancel();
        } catch {
          // ignore
        }
        activeThemeAnimRef.current = null;
      }

      if (activeViewTransitionRef.current?.skipTransition) {
        try {
          activeViewTransitionRef.current.skipTransition();
        } catch {
          // ignore if already finished
        }
        activeViewTransitionRef.current = null;
      }

      if (!docWithTransition.startViewTransition || prefersReducedMotion) {
        commitTheme(nextTheme, true);
        setThemeSwitching(true);
        window.setTimeout(() => setThemeSwitching(false), 420);
        return;
      }

      const endRadius =
        Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        ) * 1.05;
      const isToDark = nextTheme === 'dark';
      const durationMs = 620;
      const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';

      document.documentElement.style.setProperty('--vt-x', `${x}px`);
      document.documentElement.style.setProperty('--vt-y', `${y}px`);
      document.documentElement.classList.add('is-view-transitioning');
      document.documentElement.dataset.themeTransition = isToDark ? 'to-dark' : 'to-light';

      let transition: {
        ready: Promise<void>;
        finished: Promise<void>;
        skipTransition?: () => void;
      };
      try {
        transition = docWithTransition.startViewTransition(() => {
          document.documentElement.dataset.theme = nextTheme;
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
        return;
      }

      transition.ready
        .then(() => {
          if (isToDark) {
            // Light -> Dark: Lunar Eclipse contracting inward into the Moon button
            activeThemeAnimRef.current = document.documentElement.animate(
              {
                clipPath: [
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                  `circle(0px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: durationMs,
                easing,
                fill: 'forwards',
                pseudoElement: '::view-transition-old(root)',
              }
            );
          } else {
            // Dark -> Light: Solar Dawn expanding outward from the Sun button
            activeThemeAnimRef.current = document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: durationMs,
                easing,
                fill: 'forwards',
                pseudoElement: '::view-transition-new(root)',
              }
            );
          }
        })
        .catch(() => {
          // Fallback if interrupted
        });

      transition.finished
        .finally(() => {
          if (activeThemeAnimRef.current) {
            try {
              activeThemeAnimRef.current.cancel();
            } catch {
              // ignore
            }
            activeThemeAnimRef.current = null;
          }
          if (activeViewTransitionRef.current === transition) {
            activeViewTransitionRef.current = null;
          }
          document.documentElement.classList.remove('is-view-transitioning');
          delete document.documentElement.dataset.themeTransition;
          setThemeSwitching(false);
        })
        .catch(() => {
          document.documentElement.classList.remove('is-view-transitioning');
          delete document.documentElement.dataset.themeTransition;
          setThemeSwitching(false);
        });
    },
    [commitTheme]
  );

  return { theme, themeSwitching, toggleThemeOpposite };
}
