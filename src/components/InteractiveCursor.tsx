import React, { useEffect, useRef } from 'react';
import { resolveDeviceTier } from '../utils/scrollMath';
// Styles: ./InteractiveCursor.css (loaded in <head> via src/styles/app.css)

/**
 * InteractiveCursor: On-demand rAF precision cursor (0% idle CPU, 0 React re-renders).
 * - Active strictly on desktop (>=1101px) with a fine mouse pointer.
 * - Automatically hidden on mobile, tablet, and any touch interaction.
 */
export const InteractiveCursor: React.FC = () => {
  const layerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const isDesktopPointerAllowed = () => {
      const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const isCoarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
      return canHoverFine && resolveDeviceTier(window.innerWidth, isCoarse) === 'desktop';
    };

    let rafId = 0;
    let loopRunning = false;
    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let isVisible = false;
    let touchSuppressed = false;
    let currentMode: 'default' | 'pointer' | 'label' = 'default';
    let currentLabel = '';
    let activeInteractiveEl: Element | null = null;
    let dismissedEl: Element | null = null;

    const applyCursorState = (mode: 'default' | 'pointer' | 'label', label: string) => {
      const layer = layerRef.current;
      const labelEl = labelRef.current;
      if (!layer || !labelEl) return;

      if (currentMode !== mode) {
        currentMode = mode;
        layer.dataset.mode = mode;
      }

      if (currentLabel !== label) {
        currentLabel = label;
        labelEl.textContent = label;
      }
    };

    const hideCursorCompletely = () => {
      isVisible = false;
      loopRunning = false;
      cancelAnimationFrame(rafId);
      dismissedEl = null;
      activeInteractiveEl = null;
      layerRef.current?.classList.remove('is-visible', 'is-pressed');
      applyCursorState('default', '');
    };

    const resolveTarget = (rawTarget: EventTarget | null) => {
      const el = rawTarget instanceof Element ? rawTarget : null;

      if (dismissedEl && (!el || !dismissedEl.contains(el))) {
        dismissedEl = null;
      }

      if (!el) {
        activeInteractiveEl = null;
        applyCursorState('default', '');
        return;
      }

      if (dismissedEl && dismissedEl.contains(el)) {
        activeInteractiveEl = dismissedEl;
        applyCursorState('default', '');
        return;
      }

      const pushedEl = el.closest('[data-cursor-pushed="true"]');
      if (pushedEl) {
        activeInteractiveEl = pushedEl;
        applyCursorState('default', '');
        return;
      }

      const labeledEl = el.closest('[data-cursor-label]');
      if (labeledEl) {
        const label = labeledEl.getAttribute('data-cursor-label') || '';
        if (label) {
          activeInteractiveEl = labeledEl;
          applyCursorState('label', label);
          return;
        }
      }

      const controlEl = el.closest('button, a, [role="tab"], [role="button"]');
      if (controlEl) {
        activeInteractiveEl = controlEl;
        const fallbackLabel = controlEl.tagName === 'A' ? 'Open' : 'Click';
        applyCursorState('label', fallbackLabel);
        return;
      }

      const inputEl = el.closest('input, textarea');
      if (inputEl) {
        activeInteractiveEl = inputEl;
        applyCursorState('pointer', '');
        return;
      }

      activeInteractiveEl = null;
      applyCursorState('default', '');
    };

    const scheduleLoop = () => {
      if (!loopRunning && isVisible) {
        loopRunning = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    const loop = () => {
      if (!isVisible) {
        loopRunning = false;
        return;
      }

      const dx = target.x - ring.x;
      const dy = target.y - ring.y;
      ring.x += dx * 0.28;
      ring.y += dy * 0.28;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }

      // Stop rAF automatically once settled so scrolling & idle states incur 0 CPU cost
      if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25) {
        ring.x = target.x;
        ring.y = target.y;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
        }
        loopRunning = false;
        return;
      }

      rafId = requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !isDesktopPointerAllowed()) {
        touchSuppressed = e.pointerType !== 'mouse';
        if (isVisible) hideCursorCompletely();
        return;
      }
      touchSuppressed = false;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!isVisible) {
        isVisible = true;
        ring.x = e.clientX;
        ring.y = e.clientY;
        layerRef.current?.classList.add('is-visible');
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }
      resolveTarget(e.target);
      scheduleLoop();
    };

    const onTouchStart = () => {
      touchSuppressed = true;
      hideCursorCompletely();
    };

    const onMouseDown = (e: MouseEvent) => {
      if (touchSuppressed || !isDesktopPointerAllowed()) return;
      layerRef.current?.classList.add('is-pressed');
      const el = e.target instanceof Element ? e.target : null;
      const clickedTarget =
        el?.closest('[data-cursor-label], button, a, [role="tab"], [role="button"]') ??
        activeInteractiveEl;
      if (clickedTarget) {
        dismissedEl = clickedTarget;
        applyCursorState('default', '');
      }
    };

    const onMouseUp = () => {
      layerRef.current?.classList.remove('is-pressed');
    };

    const onClick = (e: MouseEvent) => {
      if (touchSuppressed || !isDesktopPointerAllowed()) return;
      const el = e.target instanceof Element ? e.target : null;
      const clickedTarget =
        el?.closest('[data-cursor-label], button, a, [role="tab"], [role="button"]') ??
        activeInteractiveEl;
      if (clickedTarget) {
        dismissedEl = clickedTarget;
        applyCursorState('default', '');
      }
    };

    const onResize = () => {
      if (!isDesktopPointerAllowed() && isVisible) {
        hideCursorCompletely();
      }
    };

    const onMouseLeave = () => {
      hideCursorCompletely();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      className="interactive-cursor-layer"
      data-mode="default"
      aria-hidden="true"
    >
      <div ref={ringRef} className="cursor-ring-shell">
        <div className="cursor-ring-visual">
          <span ref={labelRef} className="cursor-ring-label" />
        </div>
      </div>
      <div ref={dotRef} className="cursor-dot-shell">
        <div className="cursor-dot-visual" />
      </div>
    </div>
  );
};
