import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MoonIcon, SunIcon } from '../../components/PortfolioArtwork';
import { SOCIAL_PROFILES } from '../../data/portfolioData';
import type { ThemeMode } from '../../types/portfolio';
import { handleCardPointerMove } from '../../utils/cardSpotlight';
// Styles: ./FooterSection.css (loaded in <head> via src/styles/app.css)

interface FooterSectionProps {
  theme: ThemeMode;
  onToggleTheme: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  onFocusContactForm: () => void;
}

const FOOTER_EXPLORE_LINKS = [
  { href: '#top', label: 'Overview' },
  { href: '#about', label: 'About me' },
  { href: '#approach', label: 'How I learn' },
  { href: '#skills', label: 'Skills & tools' },
  { href: '#roadmap', label: 'Currently exploring' },
  { href: '#projects', label: 'Projects' },
] as const;

export const FooterSection: React.FC<FooterSectionProps> = ({
  theme,
  onToggleTheme,
  onFocusContactForm,
}) => {
  const externalProfiles = SOCIAL_PROFILES.filter((p) => p.external);

  return (
    <footer className="site-footer">
      <div className="container footer-shell">
        <div className="footer-callout sheen-card" onMouseMove={handleCardPointerMove}>
          <div className="footer-callout-copy">
            <span className="footer-callout-kicker">
              OPEN TO COLLABORATIONS &amp; OPPORTUNITIES
            </span>
            <h3>
              <span className="cipher-text">Always learning, open to what’s next.</span>
            </h3>
            <p>
              Open to student projects, internship conversations, collaborations, or honest
              feedback on my work—my inbox is always open.
            </p>
          </div>
          <div className="footer-callout-actions">
            <button
              type="button"
              className="button button-primary animated-btn footer-cta-btn"
              data-cursor-label="Chat"
              onClick={onFocusContactForm}
            >
              <span className="btn-text">Write a message</span>
              <span className="arrow-right" aria-hidden="true" />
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
              First-year B.Tech CSE (AI) student at GLA University building clean web
              experiences, solving problems in Java &amp; Python, and documenting my journey as
              I grow.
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
          <p className="footer-legal">
            © 2026 Lakshya Mishra. Designed and built from scratch.
          </p>
          <a className="back-to-top" href="#top" data-cursor-label="Top">
            BACK TO TOP <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
