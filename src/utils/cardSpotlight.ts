import type React from 'react';

export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

let spotlightRaf = 0;

/**
 * Lightweight rAF-throttled cursor radial spotlight coordinate tracker
 * for `.sheen-card` surfaces across all portfolio sections.
 */
export const handleCardPointerMove = (e: React.MouseEvent<HTMLElement>) => {
  const target = e.currentTarget;
  const clientX = e.clientX;
  const clientY = e.clientY;
  if (spotlightRaf) return;
  spotlightRaf = requestAnimationFrame(() => {
    spotlightRaf = 0;
    const rect = target.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    target.style.setProperty('--mouse-x', `${localX.toFixed(1)}px`);
    target.style.setProperty('--mouse-y', `${localY.toFixed(1)}px`);
  });
};
