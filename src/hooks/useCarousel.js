import { useRef, useState } from 'react';
import { resolveCarouselActiveIndex } from '../utils/scrollMath.js';

export function useCarousel(itemCount) {
  const containerRef = useRef(null);
  const drag = useRef(null);
  const requested = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function handleScroll() {
    const container = containerRef.current;
    const firstCard = container?.firstElementChild;
    if (!firstCard) return;

    if (window.innerWidth > 1100) return;

    if (requested.current !== null) {
      const target = container.children[requested.current];
      const offset = target.offsetLeft - firstCard.offsetLeft;
      if (Math.abs(container.scrollLeft - offset) > 1) return;
      requested.current = null;
    }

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
    requested.current = index;
    // Use layout positions so the depth effect cannot shift the scroll target.
    const offset = card.offsetLeft - container.firstElementChild.offsetLeft;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'instant'
      : 'smooth';
    container.scrollTo({ left: Math.max(0, offset), behavior });
  }

  function startDrag(event) {
    requested.current = null;
    endDrag();
    if (event.touches.length !== 1 || window.innerWidth > 1100) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const touch = event.touches[0];
    drag.current = { x: touch.clientX, y: touch.clientY };
  }

  function stretchEdge(event) {
    const start = drag.current;
    const deck = containerRef.current;
    if (!start || !deck || event.touches.length !== 1) return;
    const dx = event.touches[0].clientX - start.x;
    const dy = event.touches[0].clientY - start.y;
    if (Math.abs(dx) <= Math.abs(dy)) {
      deck.style.removeProperty('--edge-pull');
      return;
    }
    const atEnd = deck.scrollLeft >= deck.scrollWidth - deck.clientWidth - 1;
    const pulling = (dx > 0 && deck.scrollLeft <= 0) || (dx < 0 && atEnd);
    const distance = pulling ? Math.sign(dx) * Math.min(24, Math.abs(dx) * 0.2) : 0;
    if (distance) deck.style.setProperty('--edge-pull', distance + 'px');
    else deck.style.removeProperty('--edge-pull');
  }

  function endDrag() {
    drag.current = null;
    containerRef.current?.style.removeProperty('--edge-pull');
  }

  const deckEvents = {
    onScroll: handleScroll,
    onWheel: () => { requested.current = null; },
    onPointerDown: () => { requested.current = null; },
    onScrollEnd: () => {
      requested.current = null;
      handleScroll();
    },
    onTouchStart: startDrag,
    onTouchMove: stretchEdge,
    onTouchEnd: endDrag,
    onTouchCancel: endDrag,
  };
  return { containerRef, activeIndex, setActiveIndex, deckEvents, showCard };
}
