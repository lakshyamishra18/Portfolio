import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { OrbitIllustration } from '../../components/PortfolioArtwork';
import {
  HERO_NAME_LINE_1,
  HERO_NAME_LINE_2,
  HERO_ROLES,
  PROFILE_PORTRAIT_DARK,
  PROFILE_PORTRAIT_LIGHT,
} from '../../data/portfolioData';
import type { ThemeMode } from '../../types/portfolio';
import { EASE_OUT } from '../../utils/cardSpotlight';
import { computePortraitTilt } from '../../utils/scrollMath';
import { computeNextCharDelayMs, computeTypewriterState } from '../../utils/typewriter';
// Styles: ./HeroSection.css (loaded in <head> via src/styles/app.css)

/**
 * Calm, deliberate live typewriter intro on render (zero layout shift).
 */
const HeroEditorialTitle: React.FC = React.memo(() => {
  const totalChars = HERO_NAME_LINE_1.length + HERO_NAME_LINE_2.length;
  const [typedCount, setTypedCount] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return totalChars;
    }
    return 0;
  });

  useEffect(() => {
    if (typedCount >= totalChars) return;
    const delay = computeNextCharDelayMs(
      HERO_NAME_LINE_1,
      HERO_NAME_LINE_2,
      typedCount,
      78
    );
    const id = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(totalChars, prev + 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [typedCount, totalChars]);

  const { line1, line2, activeLine, done } = computeTypewriterState(
    HERO_NAME_LINE_1,
    HERO_NAME_LINE_2,
    typedCount
  );

  return (
    <h1
      id="hero-title"
      className={`hero-editorial-h1 hero-typewriter-h1 ${done ? 'is-type-done' : 'is-typing'}`}
      aria-label={`${HERO_NAME_LINE_1} ${HERO_NAME_LINE_2}`}
    >
      <span className="hero-type-ghost" aria-hidden="true">
        <span className="hero-line-mask">
          <span className="hero-line-inner">{HERO_NAME_LINE_1}</span>
        </span>
        <span className="hero-line-mask">
          <span className="hero-line-inner">{HERO_NAME_LINE_2}</span>
        </span>
      </span>

      <span className="hero-type-live" aria-hidden="true">
        <span className="hero-line-mask">
          <span className="hero-line-inner">
            {line1}
            {activeLine === 1 && !done && <span className="hero-type-caret" />}
          </span>
        </span>
        <span className="hero-line-mask">
          <span className="hero-line-inner">
            {line2}
            {activeLine === 2 && (
              <span className={`hero-type-caret ${done ? 'is-resting' : ''}`} />
            )}
          </span>
        </span>
      </span>
    </h1>
  );
});

/**
 * Isolated cycling tagline that pauses automatically when scrolled offscreen.
 */
const HeroRoleTicker: React.FC = React.memo(() => {
  const [roleIdx, setRoleIdx] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let inView = true;
    const node = wrapRef.current;
    let observer: IntersectionObserver | null = null;
    if (node && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0 }
      );
      observer.observe(node);
    }

    const id = window.setInterval(() => {
      if (inView && !document.hidden) {
        setRoleIdx((prev) => (prev + 1) % HERO_ROLES.length);
      }
    }, 3600);

    return () => {
      window.clearInterval(id);
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className="hero-kinetic-role">
      <span className="hero-role-marker" aria-hidden="true" />
      <div className="hero-role-viewport" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={HERO_ROLES[roleIdx]}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
          >
            {HERO_ROLES[roleIdx]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
});

interface HeroSectionProps {
  theme: ThemeMode;
  heroCopyRef: React.RefObject<HTMLDivElement | null>;
  heroParallaxRef: React.RefObject<HTMLDivElement | null>;
}

const STARDUST_ANGLES = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({
  theme,
  heroCopyRef,
  heroParallaxRef,
}) => {
  const [orbitBoost, setOrbitBoost] = useState(false);
  const [orbitPulseKey, setOrbitPulseKey] = useState(0);
  const orbitBoostTimerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (orbitBoostTimerRef.current) window.clearTimeout(orbitBoostTimerRef.current);
    },
    []
  );

  const handleOrbitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const tilt = computePortraitTilt(e.clientX, e.clientY, rect);
    e.currentTarget.style.setProperty('--orbit-rot-x', `${tilt.rotX}deg`);
    e.currentTarget.style.setProperty('--orbit-rot-y', `${tilt.rotY}deg`);
    e.currentTarget.style.setProperty('--orbit-shift-x', `${tilt.shiftX}px`);
    e.currentTarget.style.setProperty('--orbit-shift-y', `${tilt.shiftY}px`);
    e.currentTarget.style.setProperty('--glint-x', `${tilt.glintX}%`);
    e.currentTarget.style.setProperty('--glint-y', `${tilt.glintY}%`);
  };

  const handleOrbitLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--orbit-rot-x', '0deg');
    e.currentTarget.style.setProperty('--orbit-rot-y', '0deg');
    e.currentTarget.style.setProperty('--orbit-shift-x', '0px');
    e.currentTarget.style.setProperty('--orbit-shift-y', '0px');
    e.currentTarget.style.setProperty('--glint-x', '34%');
    e.currentTarget.style.setProperty('--glint-y', '24%');
  };

  const triggerOrbitBoost = () => {
    if (orbitBoostTimerRef.current) {
      window.clearTimeout(orbitBoostTimerRef.current);
    }
    setOrbitPulseKey((k) => k + 1);
    setOrbitBoost(true);
    orbitBoostTimerRef.current = window.setTimeout(() => {
      setOrbitBoost(false);
    }, 1050);
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-main">
        <div ref={heroCopyRef} className="hero-copy">
          <p className="hero-kicker">
            <span className="hero-kicker-dot" aria-hidden="true" />
            <span className="cipher-text">First-year B.Tech CSE (AI) · GLA University</span>
          </p>

          <HeroEditorialTitle />
          <HeroRoleTicker />

          <p className="hero-description">
            I’m a first-year Computer Science &amp; AI student who enjoys understanding how
            things work beneath the surface—and turning ideas into clean, thoughtful web
            experiences. This is where I share what I build, what I’m learning, and where I’m
            headed next.
          </p>

          <div className="hero-actions">
            <a
              className="button button-primary animated-btn"
              href="#projects"
              data-cursor-label="Work"
            >
              <span className="btn-text">Explore my work</span>
              <span className="arrow-right" aria-hidden="true" />
            </a>
            <a
              className="button button-secondary animated-btn"
              href="#connect"
              data-cursor-label="Chat"
            >
              <span className="btn-text">Let’s connect</span>
              <span className="arrow-right" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div ref={heroParallaxRef} className="identity-3d-wrap">
          <div
            className={`identity identity--aperture ${orbitBoost ? 'is-boosted' : ''}`}
            role="button"
            tabIndex={0}
            data-cursor-label="Orbit"
            aria-label="Portrait orbital frame for Lakshya Mishra. Click to boost orbital speed."
            onClick={triggerOrbitBoost}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerOrbitBoost();
              }
            }}
            onMouseMove={handleOrbitMove}
            onMouseLeave={handleOrbitLeave}
          >
            <div className="orbit-stage">
              <OrbitIllustration />

              {orbitBoost && (
                <div key={orbitPulseKey} className="orbit-slingshot-origin" aria-hidden="true">
                  <span className="orbit-eclipse-arc orbit-eclipse-arc--cyan" />
                  <span className="orbit-eclipse-arc orbit-eclipse-arc--indigo" />
                  <div className="orbit-stardust-spiral">
                    {STARDUST_ANGLES.map((deg, idx) => (
                      <span
                        key={deg}
                        className="orbit-star-arm"
                        style={{ '--star-angle': `${deg}deg` } as React.CSSProperties}
                      >
                        <span
                          className={`orbit-star-mote ${idx % 2 === 0 ? 'is-cyan' : 'is-indigo'}`}
                          style={
                            {
                              '--star-delay': `${(idx % 5) * 0.035}s`,
                              '--star-reach': `${idx % 2 === 0 ? 54 : 38}px`,
                            } as React.CSSProperties
                          }
                        />
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <span className="orbit-hover-ring" aria-hidden="true" />

              <div className="avatar-aperture" data-testid="hero-avatar-aperture">
                <img
                  className="avatar-photo avatar-photo--dark"
                  src={PROFILE_PORTRAIT_DARK}
                  alt="Lakshya Mishra — B.Tech CSE (AI) Student & Web Developer"
                  loading={theme === 'dark' ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={theme === 'dark' ? 'high' : 'low'}
                  referrerPolicy="no-referrer"
                />
                <img
                  className="avatar-photo avatar-photo--light"
                  src={PROFILE_PORTRAIT_LIGHT}
                  alt=""
                  aria-hidden="true"
                  loading={theme === 'light' ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={theme === 'light' ? 'high' : 'low'}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <span className="orbit-caption orbit-caption--centered">
              <span className="cipher-text">ALWAYS IN ORBIT</span>
            </span>
          </div>
        </div>
      </div>

      <div className="container hero-note">
        <p>LEARNING, ONE EXPERIMENT AT A TIME</p>
        <a href="#about" className="scroll-explore-link" data-cursor-label="Down">
          SCROLL TO EXPLORE <span className="scroll-arrow-glyph" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
};
