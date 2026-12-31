import { AnimatePresence, motion } from 'motion/react';
import { MoonIcon, SunIcon } from '../../components/ThemeIcons.jsx';
import { EASE_OUT } from '../../utils/cardSpotlight.js';

export function ThemeButtons({ theme, themeSwitching, onToggleTheme }) {
  const isDark = theme === 'dark';
  const rotation = isDark ? 25 : -25;
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  return (
    <>
      <button
        type="button"
        role="switch"
        data-cursor-label={isDark ? 'Light' : 'Dark'}
        aria-checked={isDark}
        aria-label={label}
        className={`theme-toggle unified-theme-switch ${themeSwitching ? 'pulse-confirm' : ''}`}
        data-switching={String(themeSwitching)}
        onClick={onToggleTheme}
      >
        <span className="theme-toggle-thumb" aria-hidden="true" />
        <span className={`theme-switch-half ${!isDark ? 'is-active' : ''}`} aria-hidden="true">
          <SunIcon />
        </span>
        <span className={`theme-switch-half ${isDark ? 'is-active' : ''}`} aria-hidden="true">
          <MoonIcon />
        </span>
      </button>

      <button
        className={`mobile-theme-toggle ${themeSwitching ? 'pulse-confirm' : ''}`}
        type="button"
        aria-label={label}
        onClick={onToggleTheme}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={theme}
            initial={{ opacity: 0, filter: 'blur(3px)', scale: 0.88, rotate: -rotation }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1, rotate: 0 }}
            exit={{ opacity: 0, filter: 'blur(3px)', scale: 0.88, rotate: rotation }}
            transition={{ duration: 0.26, ease: EASE_OUT }}
            style={{ display: 'grid', placeItems: 'center' }}
            aria-hidden="true"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </motion.span>
        </AnimatePresence>
      </button>
    </>
  );
}
