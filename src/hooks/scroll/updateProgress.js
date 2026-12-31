import { RING_CIRCUMFERENCE } from '../../components/ScrollProgress.jsx';

export function updateProgress(
  progress,
  { progressBarRef, ringCircleRef, ringPctRef, ringBtnRef, isRingScrolledRef },
) {
  if (progressBarRef.current) {
    progressBarRef.current.style.transform = `translateX(${((progress - 1) * 100).toFixed(2)}%)`;
  }
  if (ringCircleRef.current) {
    ringCircleRef.current.style.strokeDashoffset = `${(RING_CIRCUMFERENCE * (1 - progress)).toFixed(2)}`;
  }
  const percentage = Math.round(progress * 100);
  if (ringBtnRef.current?.title !== percentage + '%') {
    const percentageText = `${percentage}%`;
    if (ringPctRef.current) {
      ringPctRef.current.textContent = percentageText;
    }
    if (ringBtnRef.current) {
      ringBtnRef.current.title = percentageText;
    }
  }

  const nextRingScrolled = progress > 0.08;
  if (nextRingScrolled !== isRingScrolledRef.current) {
    isRingScrolledRef.current = nextRingScrolled;
    if (ringBtnRef.current) {
      ringBtnRef.current.classList.toggle('is-scrolled', nextRingScrolled);
      ringBtnRef.current.dataset.cursorLabel = nextRingScrolled ? 'Top' : 'Down';
      ringBtnRef.current.setAttribute(
        'aria-label',
        nextRingScrolled ? 'Scroll back to top' : 'Scroll to About section',
      );
    }
  }
}
