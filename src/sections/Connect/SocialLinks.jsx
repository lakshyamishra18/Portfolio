import { useEffect, useRef, useState } from 'react';
import { SOCIAL_PROFILES } from '../../data/socialProfiles.js';

export function SocialLinks() {
  const [tooltipWarm, setTooltipWarm] = useState(false);
  const tooltipTimer = useRef(null);

  useEffect(() => () => clearTimeout(tooltipTimer.current), []);

  function showTooltip() {
    clearTimeout(tooltipTimer.current);
    if (!tooltipWarm) tooltipTimer.current = setTimeout(() => setTooltipWarm(true), 140);
  }

  function resetTooltip() {
    clearTimeout(tooltipTimer.current);
    tooltipTimer.current = setTimeout(() => setTooltipWarm(false), 350);
  }

  return (
    <div
      className="social-links"
      data-tooltip-warm={String(tooltipWarm)}
      onPointerLeave={resetTooltip}
    >
      {SOCIAL_PROFILES.map((profile) => {
        const SocialIcon = profile.icon;
        return (
          <a
            key={profile.key}
            href={profile.href}
            target={profile.external ? '_blank' : undefined}
            rel={profile.external ? 'noopener noreferrer' : undefined}
            aria-label={
              profile.external ? `${profile.ariaLabel} (opens in a new tab)` : profile.ariaLabel
            }
            data-tooltip={profile.label}
            data-cursor-label={profile.cursorLabel}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') showTooltip();
            }}
            onFocus={showTooltip}
          >
            <span className="social-icon-inner">
              <SocialIcon />
            </span>
            <span className="social-link-label" aria-hidden="true">{profile.label}</span>
          </a>
        );
      })}
    </div>
  );
}
