import { SOCIAL_PROFILES } from '../../data/socialProfiles.js';
import { MoonIcon, SunIcon } from '../../components/ThemeIcons.jsx';

export function DrawerFooter({ theme, onToggleTheme, onClose }) {
  return (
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
          <span className="drawer-theme-icon">{theme === 'dark' ? <SunIcon /> : <MoonIcon />}</span>
          <span className="drawer-theme-action">{theme === 'dark' ? 'Light' : 'Dark'}</span>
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
              onClick={onClose}
            >
              <DrawerIcon />
              <span className="drawer-social-label">{profile.drawerLabel}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
