import { ArrowUpRight } from 'lucide-react';
import { MoonIcon, SunIcon } from '../../components/ThemeIcons.jsx';
import { SOCIAL_PROFILES } from '../../data/socialProfiles.js';
import { handleCardPointerMove } from '../../utils/cardSpotlight.js';
import { FOOTER_EXPLORE_LINKS } from './footerLinks.js';

export const Footer = ({ theme, onToggleTheme, onFocusContactForm }) => {
  const externalProfiles = SOCIAL_PROFILES.filter((p) => p.external);

  return (
    <footer className="site-footer">
      <div className="container footer-shell">
        <div className="footer-callout sheen-card" onMouseMove={handleCardPointerMove}>
          <div className="footer-callout-copy">
            <span className="footer-callout-kicker">HAVE A QUESTION?</span>
            <h3>
              <span className="cipher-text">Let’s talk about the details.</span>
            </h3>
            <p>
              If you’re curious about a design choice or a piece of code, send me a note.
              I’d be happy to walk you through it.
            </p>
          </div>
          <div className="footer-callout-actions">
            <button
              type="button"
              className="button button-primary animated-btn magnetic-action footer-cta-btn"
              data-cursor-label="Chat"
              onClick={onFocusContactForm}
            >
              <span className="magnetic-content">
                <span className="btn-text">Write a message</span>
                <span className="arrow-right" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>

        <div className="footer-columns">
          <div className="footer-col footer-col-brand">
            <a className="footer-brand" href="#top" data-cursor-label="Home">
              <span className="cipher-text">
                lakshya<span className="brand-tld">.dev</span>
              </span>
            </a>
            <p className="footer-bio">
              My corner of the web for projects, ideas and the things I’m learning through college.
            </p>
            <button
              type="button"
              className="footer-theme-pill animated-btn"
              data-cursor-label={theme === 'dark' ? 'Light' : 'Dark'}
              onClick={onToggleTheme}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} mode</span>
            </button>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              {FOOTER_EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} data-cursor-label="Go">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Profiles</h4>
            <ul>
              {externalProfiles.map((profile) => (
                <li key={profile.key}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="Open"
                  >
                    {profile.label} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p className="footer-legal">© {new Date().getFullYear()} Lakshya Mishra.</p>
          <a className="back-to-top" href="#top" data-cursor-label="Top">
            BACK TO TOP <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
