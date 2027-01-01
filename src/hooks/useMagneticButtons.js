import { useEffect } from 'react';

const REACH = 54;

function nearestAction(event) {
  const hovered = event.target.closest('button, a, [role="button"], input, textarea');
  const actions = hovered ? [hovered] : document.querySelectorAll('.magnetic-action');
  let nearest = null;
  let distance = REACH;

  for (const action of actions) {
    if (!action.matches('.magnetic-action:not(:disabled)')) continue;
    const bounds = action.parentElement.getBoundingClientRect();
    if (!bounds.width || !bounds.height) continue;

    const dx = event.clientX - (bounds.left + bounds.width / 2);
    const dy = event.clientY - (bounds.top + bounds.height / 2);
    const outsideX = Math.max(0, Math.abs(dx) - bounds.width / 2);
    const outsideY = Math.max(0, Math.abs(dy) - bounds.height / 2);
    const gap = Math.hypot(outsideX, outsideY);
    if (gap >= distance) continue;

    distance = gap;
    const strength = 1 - gap / REACH;
    const maxX = Math.min(12, bounds.width * 0.07);
    const maxY = Math.min(8, bounds.height * 0.16);
    nearest = {
      action,
      x: Math.sign(dx) * Math.min(Math.abs(dx) * 0.32, maxX) * strength,
      y: Math.sign(dy) * Math.min(Math.abs(dy) * 0.32, maxY) * strength,
    };
  }
  return nearest;
}

export function useMagneticButtons() {
  useEffect(() => {
    const enabled = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    let active = null;

    function reset() {
      active?.removeAttribute('data-pulling');
      active?.style.removeProperty('--pull-x');
      active?.style.removeProperty('--pull-y');
      active = null;
    }

    function move(event) {
      if (!enabled.matches || event.pointerType !== 'mouse') {
        reset();
        return;
      }
      const next = nearestAction(event);
      if (active !== next?.action) reset();
      if (!next) return;
      active = next.action;
      active.setAttribute('data-pulling', '');
      active.style.setProperty('--pull-x', next.x.toFixed(1) + 'px');
      active.style.setProperty('--pull-y', next.y.toFixed(1) + 'px');
    }

    function leave(event) {
      if (!event.relatedTarget) reset();
    }

    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('touchstart', reset, { passive: true });
    document.addEventListener('pointerout', leave);
    window.addEventListener('scroll', reset, { passive: true });
    window.addEventListener('blur', reset);
    enabled.addEventListener('change', reset);
    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('touchstart', reset);
      document.removeEventListener('pointerout', leave);
      window.removeEventListener('scroll', reset);
      window.removeEventListener('blur', reset);
      enabled.removeEventListener('change', reset);
      reset();
    };
  }, []);
}
