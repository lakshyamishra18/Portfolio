import { useEffect } from 'react';
import { PORTRAITS, PREVIEWS } from '../data/images.js';

export function useImagePreload() {
  // Decode both themes after the first page load so switching feels immediate.
  useEffect(() => {
    let idleId = 0;
    let timerId = 0;

    const warmImages = () => {
      const images = [...Object.values(PORTRAITS), ...Object.values(PREVIEWS)];
      for (const src of images) {
        const image = new Image();
        image.decoding = 'async';
        image.src = src;
        image.decode?.().catch(() => {
          // The image can still load normally if decoding is interrupted.
        });
      }
    };

    const scheduleWarm = () => {
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(warmImages, { timeout: 2200 });
      } else {
        timerId = window.setTimeout(warmImages, 1400);
      }
    };

    if (document.readyState === 'complete') scheduleWarm();
    else window.addEventListener('load', scheduleWarm, { once: true });
    return () => {
      window.removeEventListener('load', scheduleWarm);
      if (idleId) window.cancelIdleCallback?.(idleId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);
}
