import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronRight, X } from 'lucide-react';
import { EASE_OUT } from '../../utils/cardSpotlight.js';
import { Brand } from './Brand.jsx';
import { DrawerFooter } from './DrawerFooter.jsx';
import { ThemeButtons } from './ThemeButtons.jsx';
import { NAV_ITEMS, CONNECT_LINK } from './navigation.js';

function NavLink({ item, index, onClose }) {
  return (
    <a
      href={item.href}
      data-nav-id={item.id}
      data-cursor-label="Go"
      className="nav-pill-link"
      style={{ '--drawer-stagger': index }}
      onClick={onClose}
    >
      <span className="drawer-link-index mobile-only" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="nav-link-text">{item.label}</span>
      <ChevronRight size={15} className="drawer-link-chevron mobile-only" aria-hidden="true" />
    </a>
  );
}

export const Header = ({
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

  const menuToggleRef = useRef(null);
  const drawerCloseRef = useRef(null);
  const resumeBtnRef = useRef(null);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('menu-is-open');
      drawerCloseRef.current?.focus();
    } else {
      document.body.classList.remove('menu-is-open');
    }

    const onKeyDown = (e) => {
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

    const onPointerDown = (e) => {
      if (
        resumePopoverOpen &&
        resumeBtnRef.current &&
        !resumeBtnRef.current.parentElement?.contains(e.target)
      ) {
        setResumePopoverOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.body.classList.remove('menu-is-open');
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen, resumePopoverOpen, setMenuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  const handleToggleResumePopover = (e) => {
    const btnRect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX ? `${Math.round(e.clientX - btnRect.left)}px` : '50%';
    setPopoverOrigin(`${clickX} top`);
    setResumePopoverOpen((prev) => !prev);
  };

  return (
    <header ref={headerRef} className="site-header enhanced-header" data-scrolled="false">
      <div className="container navigation navigation--balanced">
        <div className="nav-zone-brand">
          <Brand />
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
          <span className="navigation-pill" aria-hidden="true" />
          <div className="drawer-header">
            <div className="drawer-brand-stack">
              <span className="drawer-brand">
                lakshya<span className="brand-tld">.dev</span>
              </span>
              <span className="drawer-subtitle mobile-only">Lakshya Mishra · Computer Science &amp; AI</span>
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

          {NAV_ITEMS.map((item, index) => (
            <NavLink key={item.id} item={item} index={index} onClose={closeMenu} />
          ))}
          <div className="resume-popover-wrap" style={{ '--drawer-stagger': NAV_ITEMS.length }}>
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
                {String(NAV_ITEMS.length + 1).padStart(2, '0')}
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
                  style={{
                    '--popover-transform-origin': popoverOrigin,
                  }}
                  initial={{ opacity: 0, scale: 0.95, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 4 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                >
                  My resume isn’t available yet. Feel free to get in touch about internships or projects.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink item={CONNECT_LINK} index={NAV_ITEMS.length + 1} onClose={closeMenu} />
          <DrawerFooter theme={theme} onToggleTheme={onToggleTheme} onClose={closeMenu} />
        </nav>

        <div className="navigation-actions nav-zone-actions">
          <ThemeButtons
            theme={theme}
            themeSwitching={themeSwitching}
            onToggleTheme={onToggleTheme}
          />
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
        onClick={closeMenu}
      />
    </header>
  );
};
