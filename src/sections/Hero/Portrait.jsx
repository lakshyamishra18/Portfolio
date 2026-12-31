import { useEffect, useRef, useState } from 'react';
import { BOOST_DURATION, boostOrbit } from './orbitBoost.js';
import { OrbitIllustration } from './OrbitIllustration.jsx';
import { PORTRAITS } from '../../data/images.js';
import { computePortraitTilt } from '../../utils/scrollMath.js';

const STARDUST_ANGLES = [0, 60, 120, 180, 240, 300];

export function Portrait({ theme, heroParallaxRef }) {
  const [orbitBoost, setOrbitBoost] = useState(false);
  const [orbitPulseKey, setOrbitPulseKey] = useState(0);
  const orbitBoostTimerRef = useRef(null);
  const frameRef = useRef(0);
  const rateRef = useRef(1);

  useEffect(
    () => () => {
      clearTimeout(orbitBoostTimerRef.current);
      cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  function handleOrbitMove(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frame = event.currentTarget;
    const tilt = computePortraitTilt(event.clientX, event.clientY, frame.getBoundingClientRect());
    frame.style.setProperty('--orbit-rot-x', tilt.rotX + 'deg');
    frame.style.setProperty('--orbit-rot-y', tilt.rotY + 'deg');
    frame.style.setProperty('--orbit-shift-x', tilt.shiftX + 'px');
    frame.style.setProperty('--orbit-shift-y', tilt.shiftY + 'px');
    frame.style.setProperty('--glint-x', tilt.glintX + '%');
    frame.style.setProperty('--glint-y', tilt.glintY + '%');
  }

  function handleOrbitLeave(event) {
    const style = event.currentTarget.style;
    style.setProperty('--orbit-rot-x', '0deg');
    style.setProperty('--orbit-rot-y', '0deg');
    style.setProperty('--orbit-shift-x', '0px');
    style.setProperty('--orbit-shift-y', '0px');
    style.setProperty('--glint-x', '34%');
    style.setProperty('--glint-y', '24%');
  }

  function triggerOrbitBoost(event) {
    clearTimeout(orbitBoostTimerRef.current);
    cancelAnimationFrame(frameRef.current);
    setOrbitPulseKey((key) => key + 1);
    setOrbitBoost(true);
    orbitBoostTimerRef.current = window.setTimeout(() => setOrbitBoost(false), BOOST_DURATION);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rings = event.currentTarget.querySelectorAll('.orbit-art g');
    const animations = Array.from(rings).flatMap((ring) => ring.getAnimations?.() ?? []);
    const startTime = performance.now();
    const tick = boostOrbit(animations, startTime, rateRef.current);

    function updateSpeed(time) {
      rateRef.current = tick(time);
      if (time - startTime < BOOST_DURATION) {
        frameRef.current = requestAnimationFrame(updateSpeed);
      }
    }
    frameRef.current = requestAnimationFrame(updateSpeed);
  }

  return (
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
            triggerOrbitBoost(e);
          }
        }}
        onMouseMove={handleOrbitMove}
        onMouseLeave={handleOrbitLeave}
      >
        <div className="orbit-stage">
          <OrbitIllustration />

          {orbitBoost && (
            <div key={orbitPulseKey} className="orbit-slingshot-origin" aria-hidden="true">
              <span className="orbit-boost-rim" />
              <span className="orbit-eclipse-arc orbit-eclipse-arc--cyan" />
              <span className="orbit-eclipse-arc orbit-eclipse-arc--indigo" />
              <div className="orbit-stardust-spiral">
                {STARDUST_ANGLES.map((deg, index) => (
                  <span
                    key={deg}
                    className="orbit-star-arm"
                    style={{ '--star-angle': `${deg}deg` }}
                  >
                    <span
                      className={`orbit-star-mote ${index % 2 === 0 ? 'is-cyan' : 'is-indigo'}`}
                      style={{
                        '--star-delay': `${index * 0.025}s`,
                        '--star-reach': `${index % 2 === 0 ? 40 : 28}px`,
                      }}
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
              src={PORTRAITS.dark}
              alt="Lakshya Mishra"
              loading={theme === 'dark' ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={theme === 'dark' ? 'high' : 'low'}
              referrerPolicy="no-referrer"
            />
            <img
              className="avatar-photo avatar-photo--light"
              src={PORTRAITS.light}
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
  );
}
