import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EASE_OUT } from '../../utils/cardSpotlight.js';
import { HERO_ROLES } from './heroText.js';

export const RoleTicker = React.memo(() => {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const tickerRef = useRef(null);

  useEffect(() => {
    if (reduceMotion) return;
    let inView = true;
    const node = tickerRef.current;
    let observer = null;
    if (node && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0 },
      );
      observer.observe(node);
    }

    const id = window.setInterval(() => {
      if (inView && !document.hidden) {
        setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
      }
    }, 4600);

    return () => {
      window.clearInterval(id);
      observer?.disconnect();
    };
  }, [reduceMotion]);

  return (
    <div ref={tickerRef} className="hero-kinetic-role">
      <span className="hero-role-marker" aria-hidden="true" />
      <div className="hero-role-viewport" aria-live="off">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={HERO_ROLES[roleIndex]}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: EASE_OUT }}
          >
            {HERO_ROLES[roleIndex]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
});
