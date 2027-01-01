import { useEffect, useRef, useState } from 'react';
import { BOOST_DURATION, boostOrbit } from './orbitBoost.js';
import { OrbitIllustration } from './OrbitIllustration.jsx';
import { PORTRAITS } from '../../data/images.js';
import { computePortraitTilt } from '../../utils/scrollMath.js';

export function Portrait({ theme, heroParallaxRef }) {
  const [orbitBoost, setOrbitBoost] = useState(false);
  const [pulse, setPulse] = useState({ key: 0, angle: 0 });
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
    if (event.pointerType !== 'mouse') return;
    const canTilt = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    if (!canTilt.matches) return;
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
    const bounds = event.currentTarget.querySelector('.orbit-stage').getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    const angle = event.detail ? (Math.atan2(y, x) * 180) / Math.PI + 90 : 0;
    setPulse((previous) => ({ key: previous.key + 1, angle }));
    setOrbitBoost(true);
    orbitBoostTimerRef.current = window.setTimeout(() => setOrbitBoost(false), BOOST_DURATION);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rings = event.currentTarget.querySelectorAll('.orbit-art g:not(.orbit-plane)');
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
        aria-label="Portrait orbital frame for Lakshya Mishra. Activate to send a pulse around the orbit."
        onClick={triggerOrbitBoost}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!e.repeat) triggerOrbitBoost(e);
          }
        }}
        onPointerMove={handleOrbitMove}
        onPointerLeave={handleOrbitLeave}
      >
        <div className="orbit-stage">
          <OrbitIllustration />

          {orbitBoost && (
            <div
              key={pulse.key}
              className="orbit-slingshot-origin"
              style={{ '--launch-angle': pulse.angle + 'deg' }}
              aria-hidden="true"
            >
              <span className="orbit-boost-rim" />
              <span className="orbit-wave" />
              <span className="orbit-comet">
                <span className="orbit-comet-tail" />
              </span>
              <span className="orbit-comet orbit-comet--opposite">
                <span className="orbit-comet-tail" />
              </span>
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
          <span className="orbit-touch-hint" aria-hidden="true">Tap for a pulse</span>
        </span>
      </div>
    </div>
  );
}
