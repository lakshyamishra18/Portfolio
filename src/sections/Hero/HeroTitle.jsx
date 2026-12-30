import React, { useEffect, useState } from 'react';
import { HERO_NAME_LINE_1, HERO_NAME_LINE_2 } from './heroText.js';
import { computeNextCharDelayMs, computeTypewriterState } from './typewriter.js';

export const HeroTitle = React.memo(() => {
  const totalChars = HERO_NAME_LINE_1.length + HERO_NAME_LINE_2.length;
  const [typedCount, setTypedCount] = useState(() => {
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
    const delay = computeNextCharDelayMs(HERO_NAME_LINE_1, HERO_NAME_LINE_2, typedCount, 78);
    const id = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(totalChars, prev + 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [typedCount, totalChars]);

  const { line1, line2, activeLine, done } = computeTypewriterState(
    HERO_NAME_LINE_1,
    HERO_NAME_LINE_2,
    typedCount,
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
            {activeLine === 2 && <span className={`hero-type-caret ${done ? 'is-resting' : ''}`} />}
          </span>
        </span>
      </span>
    </h1>
  );
});
