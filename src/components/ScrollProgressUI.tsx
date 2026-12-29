import React from 'react';
import { ArrowUp } from 'lucide-react';
// Styles: ./ScrollProgressUI.css (loaded in <head> via src/styles/app.css)

interface ScrollProgressBarProps {
  progressBarRef: React.RefObject<HTMLDivElement | null>;
}

export const ScrollProgressBar: React.FC<ScrollProgressBarProps> = ({ progressBarRef }) => (
  <div
    ref={progressBarRef}
    className="scroll-progress-bar"
    aria-hidden="true"
    style={{ width: '100%', transform: 'scaleX(0)' }}
  />
);

interface FloatingScrollRingProps {
  ringBtnRef: React.RefObject<HTMLButtonElement | null>;
  ringCircleRef: React.RefObject<SVGCircleElement | null>;
  ringPctRef: React.RefObject<HTMLSpanElement | null>;
  isRingScrolledRef: React.MutableRefObject<boolean>;
  hidden: boolean;
}

const RING_CIRCUMFERENCE = 2 * Math.PI * 18;

export const FloatingScrollRing: React.FC<FloatingScrollRingProps> = ({
  ringBtnRef,
  ringCircleRef,
  ringPctRef,
  isRingScrolledRef,
  hidden,
}) => (
  <button
    ref={ringBtnRef}
    type="button"
    data-cursor-label="Down"
    className="compact-scroll-ring"
    aria-label="Scroll to About section"
    title="0%"
    hidden={hidden}
    onClick={() => {
      if (isRingScrolledRef.current) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }
    }}
  >
    <svg className="compact-ring-svg" viewBox="0 0 44 44" aria-hidden="true">
      <circle className="compact-ring-track" cx="22" cy="22" r="18" />
      <circle
        ref={ringCircleRef}
        className="compact-ring-progress"
        cx="22"
        cy="22"
        r="18"
        strokeDasharray={RING_CIRCUMFERENCE}
        strokeDashoffset={RING_CIRCUMFERENCE}
      />
    </svg>
    <span className="compact-ring-center" aria-hidden="true">
      <span className="compact-ring-arrow">
        <ArrowUp size={14} />
      </span>
      <span ref={ringPctRef} className="compact-ring-pct">
        0%
      </span>
    </span>
  </button>
);
