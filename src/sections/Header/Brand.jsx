import { useEffect, useRef, useState } from 'react';
import { computeCipherFrame } from './brandAnimation.js';

export const Brand = () => {
  const target = 'lakshya.dev';
  const [display, setDisplay] = useState(target);
  const [decoding, setDecoding] = useState(false);
  const timerRef = useRef(null);

  const animateBrand = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (timerRef.current) window.clearInterval(timerRef.current);

    let frame = 0;
    setDecoding(true);
    timerRef.current = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor(frame / 2);
      setDisplay(computeCipherFrame(target, revealed, frame));
      if (revealed >= target.length) {
        setDecoding(false);
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      }
    }, 30);
  };

  useEffect(
    () => () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    },
    [],
  );

  const dotIndex = display.indexOf('.');
  const leftPart = dotIndex >= 0 ? display.slice(0, dotIndex) : display;
  const rightPart = dotIndex >= 0 ? display.slice(dotIndex) : '';

  return (
    <a
      className={`brand enhanced-brand ${decoding ? 'is-decoding' : ''}`}
      href="#top"
      aria-label="Lakshya Mishra, home"
      data-cursor-label="Home"
      onMouseEnter={animateBrand}
    >
      <span className="brand-text">
        {leftPart}
        <span className="brand-tld">{rightPart}</span>
      </span>
    </a>
  );
};
