import { useRef, useState } from 'react';
import { resolveCarouselActiveIndex, resolveDeviceTier } from '../utils/scrollMath.js';

export function useCarousel(itemCount) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function handleScroll() {
    const container = containerRef.current;
    const firstCard = container?.firstElementChild;
    if (!firstCard) return;

    const isCoarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (resolveDeviceTier(window.innerWidth, isCoarse) === 'desktop') return;

    const style = window.getComputedStyle(container);
    const gap = Number.parseFloat(style.columnGap || style.gap) || 14;
    const stepWidth = firstCard.getBoundingClientRect().width + gap;
    setActiveIndex(resolveCarouselActiveIndex(container.scrollLeft, stepWidth, itemCount));
  }

  function showCard(index) {
    const container = containerRef.current;
    const card = container?.children[index];
    if (!card) return;

    setActiveIndex(index);
    // Use the distance between the two edges, even when the parent is positioned.
    const offset = card.getBoundingClientRect().left - container.getBoundingClientRect().left;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'instant'
      : 'smooth';
    container.scrollTo({ left: Math.max(0, container.scrollLeft + offset), behavior });
  }

  return { containerRef, activeIndex, setActiveIndex, handleScroll, showCard };
}
