import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronRight, X } from 'lucide-react';
import { MoonIcon, SunIcon } from '../../components/PortfolioArtwork';
import { NAV_ITEMS, SOCIAL_PROFILES } from '../../data/portfolioData';
import type { ThemeMode } from '../../types/portfolio';
import { EASE_OUT } from '../../utils/cardSpotlight';
import { computeCipherFrame, DEFAULT_CIPHER_GLYPHS } from '../../utils/cipherText';
// Styles: ./Header.css (loaded in <head> via src/styles/app.css)

/**
 * ScrambleBrand: Creative developer micro-interaction on `lakshya.dev` brand logo.
 * Uses shared `computeCipherFrame` utility on hover.
 */
const ScrambleBrand: React.FC = () => {
  const target = 'lakshya.dev';
  const [display, setDisplay] = useState(target);
  const [decoding, setDecoding] = useState(false);
  const timerRef = useRef<number | null>(null);

  const triggerDecode = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (timerRef.current) window.clearInterval(timerRef.current);

    let frame = 0;
    setDecoding(true);
    timerRef.current = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor(frame / 2);
      const next = computeCipherFrame(target, revealed, frame, DEFAULT_CIPHER_GLYPHS);
      setDisplay(next);
      if (revealed >= target.length) {
        setDisplay(target);
        setDecoding(false);
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      }
    }, 30);
  };

  useEffect(
    () => () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    },
    []
  );

  const dotIdx = display.indexOf('.');
  const leftPart = dotIdx >= 0 ? display.slice(0, dotIdx) : display;
  const rightPart = dotIdx >= 0 ? display.slice(dotIdx) : '';

  return (
    <a
      className={`brand enhanced-brand ${decoding ? 'is-decoding' : ''}`}
      href="#top"
      aria-label="Lakshya Mishra, home"
      data-cursor-label="Home"
      onMouseEnter={triggerDecode}
    >
      <span className="brand-text">
        {leftPart}
        <span className="brand-tld">{rightPart}</span>
      </span>
    </a>
  );
};

interface HeaderProps {
  headerRef: React.RefObject<HTMLElement | null>;
  navRef: React.RefObject<HTMLElement | null>;
  theme: ThemeMode;
  themeSwitching: boolean;
  onToggleTheme: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Header: React.FC<HeaderProps> = ({
  headerRef,
  navRef,
  theme,
  themeSwitching,
  onToggleTheme,
  menuOpen,
  setMenuOpen,
}) => {
  const [resumePopoverOpen, setResumePopoverOpen] = useState(false);
  const [popoverOrigin, setPopoverOrigin] = useState('top center');

  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const resumeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('menu-is-open');
      drawerCloseRef.current?.focus();
    } else {
      document.body.classList.remove('menu-is-open');
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (menuOpen) {
          setMenuOpen(false);
          menuToggleRef.current?.focus();
        }
        if (resumePopoverOpen) {
          setResumePopoverOpen(false);
          resumeBtnRef.current?.focus();
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (
        resumePopoverOpen &&
        resumeBtnRef.current &&
        !resumeBtnRef.current.parentElement?.contains(e.target as Node)
      ) {
        setResumePopoverOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen, resumePopoverOpen, setMenuOpen]);

  const handleToggleResumePopover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btnRect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX ? `${Math.round(e.clientX - btnRect.left)}px` : '50%';
    setPopoverOrigin(`${clickX} top`);
    setResumePopoverOpen((prev) => !prev);
  };

  return (
    <header ref={headerRef} className="site-header enhanced-header" data-scrolled="false">
      <div className="container navigation navigation--balanced">
        <div className="nav-zone-brand">
          <ScrambleBrand />
        </div>

        <nav
          ref={navRef}
          id="navigation-menu"
          className="nav-links enhanced-nav-links"
          aria-label="Main navigation"
          data-open={String(menuOpen)}
          role={menuOpen ? 'dialog' : undefined}
          aria-modal={menuOpen ? 'true' : undefined}
        >
          <div className="drawer-header">
            <div className="drawer-brand-stack">
              <span className="drawer-brand">
                lakshya<span className="brand-tld">.dev</span>
              </span>
              <span className="drawer-subtitle mobile-only">
                B.Tech CSE (AI) · GLA University
              </span>
            </div>
            <button
              ref={drawerCloseRef}
              className="drawer-close"
              type="button"
              aria-label="Close navigation"
              onClick={() => {
                setMenuOpen(false);
                menuToggleRef.current?.focus();
              }}
            >
              <X size={18} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              data-nav-id={item.id}
              data-cursor-label="Go"
              className="nav-pill-link"
              style={{ '--drawer-stagger': idx } as React.CSSProperties}
              onClick={() => setMenuOpen(false)}
            >
              <span className="drawer-link-index mobile-only" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="nav-link-text">{item.label}</span>
              <ChevronRight
                size={15}
                className="drawer-link-chevron mobile-only"
                aria-hidden="true"
              />
            </a>
          ))}

          <div
            className="resume-popover-wrap"
            style={{ '--drawer-stagger': NAV_ITEMS.length } as React.CSSProperties}
          >
            <button
              ref={resumeBtnRef}
              className="resume-unavailable nav-pill-link"
              type="button"
              data-cursor-label="Info"
              aria-expanded={resumePopoverOpen}
              aria-haspopup="dialog"
              onClick={handleToggleResumePopover}
            >
              <span className="drawer-link-index mobile-only" aria-hidden="true">
                05
              </span>
              <span className="nav-link-text">Resume</span>
              <span className="drawer-resume-meta mobile-only" aria-hidden="true">
                Soon
              </span>
            </button>
            <AnimatePresence mode="popLayout">
              {resumePopoverOpen && (
                <motion.div
                  role="status"
                  className="anchored-popover"
                  style={
                    {
                      '--popover-transform-origin': popoverOrigin,
                    } as React.CSSProperties
                  }
                  initial={{ opacity: 0, scale: 0.95, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 4 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                >
                  A downloadable resume PDF will be published here once finalized.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#connect"
            data-nav-id="connect"
            data-cursor-label="Go"
            className="nav-pill-link"
            style={{ '--drawer-stagger': NAV_ITEMS.length + 1 } as React.CSSProperties}
            onClick={() => setMenuOpen(false)}
          >
            <span className="drawer-link-index mobile-only" aria-hidden="true">
              06
            </span>
            <span className="nav-link-text">Connect</span>
            <ChevronRight
              size={15}
              className="drawer-link-chevron mobile-only"
              aria-hidden="true"
            />
          </a>

          <div className="drawer-footer mobile-only">
            <button
              type="button"
              className="drawer-theme-row"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <span className="drawer-theme-copy">
                <span className="drawer-theme-kicker">APPEARANCE</span>
                <span className="drawer-theme-value">
                  {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                </span>
              </span>
              <span className="drawer-theme-pill" aria-hidden="true">
                <span className="drawer-theme-icon">
                  {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                </span>
                <span className="drawer-theme-action">
                  {theme === 'dark' ? 'Light' : 'Dark'}
                </span>
              </span>
            </button>

            <div className="drawer-social-dock" aria-label="Quick profile links">
              {SOCIAL_PROFILES.map((profile) => {
                const DrawerIcon = profile.drawerIcon;
                return (
                  <a
                    key={profile.key}
                    href={profile.href}
                    target={profile.external ? '_blank' : undefined}
                    rel={profile.external ? 'noopener noreferrer' : undefined}
                    aria-label={profile.ariaLabel}
                    title={profile.label}
                    onClick={() => setMenuOpen(false)}
                  >
                    <DrawerIcon />
                    <span className="drawer-social-label">{profile.drawerLabel}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </nav>

        <div className="navigation-actions nav-zone-actions">
          <button
            type="button"
            role="switch"
            data-cursor-label={theme === 'dark' ? 'Light' : 'Dark'}
            aria-checked={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`theme-toggle unified-theme-switch ${themeSwitching ? 'pulse-confirm' : ''}`}
            data-switching={String(themeSwitching)}
            onClick={onToggleTheme}
          >
            <span className="theme-toggle-thumb" aria-hidden="true" />
            <span
              className={`theme-switch-half ${theme === 'light' ? 'is-active' : ''}`}
              aria-hidden="true"
            >
              <SunIcon />
            </span>
            <span
              className={`theme-switch-half ${theme === 'dark' ? 'is-active' : ''}`}
              aria-hidden="true"
            >
              <MoonIcon />
            </span>
          </button>

          <button
            className={`mobile-theme-toggle ${themeSwitching ? 'pulse-confirm' : ''}`}
            type="button"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={onToggleTheme}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="mobile-sun"
                  initial={{ opacity: 0, scale: 0.88, rotate: -25 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.88, rotate: 25 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  style={{ display: 'grid', placeItems: 'center' }}
                  aria-hidden="true"
                >
                  <SunIcon />
                </motion.span>
              ) : (
                <motion.span
                  key="mobile-moon"
                  initial={{ opacity: 0, scale: 0.88, rotate: 25 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.88, rotate: -25 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  style={{ display: 'grid', placeItems: 'center' }}
                  aria-hidden="true"
                >
                  <MoonIcon />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            ref={menuToggleRef}
            className="menu-toggle"
            type="button"
            data-open={String(menuOpen)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-controls="navigation-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-bar menu-bar--top" aria-hidden="true" />
            <span className="menu-bar menu-bar--mid" aria-hidden="true" />
            <span className="menu-bar menu-bar--bot" aria-hidden="true" />
          </button>
        </div>
      </div>

      <button
        className="nav-overlay"
        type="button"
        tabIndex={-1}
        aria-label="Close navigation overlay"
        hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      />
    </header>
  );
};
