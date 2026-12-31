import { ArrowUp } from 'lucide-react';

export const ScrollProgressBar = ({ progressBarRef }) => (
  <div
    ref={progressBarRef}
    className="scroll-progress-bar"
    aria-hidden="true"
    style={{ width: '100%', transform: 'translateX(-100%)' }}
  />
);

export const RING_CIRCUMFERENCE = 2 * Math.PI * 18;

export const ScrollRing = ({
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
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth';
      if (isRingScrolledRef.current) {
        window.scrollTo({ top: 0, behavior });
      } else {
        document.getElementById('about')?.scrollIntoView({ behavior });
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
