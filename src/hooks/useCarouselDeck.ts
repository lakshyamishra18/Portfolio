import { useCallback } from 'react';
import { resolveCarouselActiveIndex, resolveDeviceTier } from '../utils/scrollMath';

/**
 * Shared mobile & tablet horizontal swipe deck helpers.
 * Uses getBoundingClientRect() delta so scrolling to a card works accurately
 * regardless of CSS offsetParent positioning.
 */
export function useCarouselDeck() {
  const handleDeckScroll = useCallback(
    (
      container: HTMLDivElement | null,
      totalItems: number,
      onIndex: (idx: number) => void
    ) => {
      const isCoarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
      if (!container || resolveDeviceTier(window.innerWidth, isCoarse) === 'desktop') return;
      const firstChild = container.firstElementChild as HTMLElement | null;
      if (!firstChild) return;
      const style = window.getComputedStyle(container);
      const gap = Number.parseFloat(style.columnGap || style.gap || '14') || 14;
      const stepWidth = firstChild.getBoundingClientRect().width + gap;
      const nextIdx = resolveCarouselActiveIndex(container.scrollLeft, stepWidth, totalItems);
      onIndex(nextIdx);
    },
    []
  );

  const scrollDeckToCard = useCallback(
    (
      container: HTMLDivElement | null,
      index: number,
      onIndex: (idx: number) => void
    ) => {
      if (!container) return;
      const targetCard = container.children[index] as HTMLElement | undefined;
      if (!targetCard) return;
      onIndex(index);
      const containerRect = container.getBoundingClientRect();
      const targetRect = targetCard.getBoundingClientRect();
      const targetScrollLeft = container.scrollLeft + (targetRect.left - containerRect.left);
      container.scrollTo({
        left: Math.max(0, targetScrollLeft),
        behavior: 'smooth',
      });
    },
    []
  );

  return { handleDeckScroll, scrollDeckToCard };
}
