import { useRef, useState } from 'react';
import { resolveCarouselActiveIndex, resolveDeviceTier } from '../utils/scrollMath.js';

export function useCarousel(itemCount) {
  const containerRef = useRef(null);
  const drag = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function handleScroll() {
    const container = containerRef.current;
    const firstCard = container?.firstElementChild;
    if (!firstCard) return;

    const isCoarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (resolveDeviceTier(window.innerWidth, isCoarse) === 'desktop') return;

    const style = window.getComputedStyle(container);
    const gap = Number.parseFloat(style.columnGap || style.gap) || 14;
    const stepWidth = firstCard.offsetWidth + gap;
    setActiveIndex(resolveCarouselActiveIndex(container.scrollLeft, stepWidth, itemCount));
  }

  function showCard(index) {
    const container = containerRef.current;
    const card = container?.children[index];
    if (!card) return;

    setActiveIndex(index);
    // Use the distance between the two edges, even when the parent is positioned.
    const offset = card.offsetLeft - container.firstElementChild.offsetLeft;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'instant'
      : 'smooth';
    container.scrollTo({ left: Math.max(0, offset), behavior });
  }

  function startDrag(event) {
    if (event.touches.length !== 1 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const touch = event.touches[0];
    drag.current = { x: touch.clientX, y: touch.clientY };
  }

  function stretchEdge(event) {
    const start = drag.current;
    const deck = containerRef.current;
    if (!start || event.touches.length !== 1) return;
    const dx = event.touches[0].clientX - start.x;
    const dy = event.touches[0].clientY - start.y;
    if (Math.abs(dx) <= Math.abs(dy)) return;
    const atEnd = deck.scrollLeft >= deck.scrollWidth - deck.clientWidth - 1;
    const pulling = (dx > 0 && deck.scrollLeft <= 0) || (dx < 0 && atEnd);
    deck.style.setProperty('--edge-pull', pulling ? Math.sign(dx) * Math.min(24, Math.abs(dx) * 0.2) + 'px' : '0px');
  }

  function endDrag() {
    drag.current = null;
    containerRef.current?.style.removeProperty('--edge-pull');
  }

  const deckEvents = {
    onScroll: handleScroll,
    onTouchStart: startDrag,
    onTouchMove: stretchEdge,
    onTouchEnd: endDrag,
    onTouchCancel: endDrag,
  };
  return { containerRef, activeIndex, setActiveIndex, deckEvents, showCard };
}
