import { useEffect, useRef } from 'react';
import { resolveDeviceTier } from '../utils/scrollMath.js';
import { getCursorTarget } from './cursorTarget.js';
export const InteractiveCursor = () => {
  const layerRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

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
    let currentMode = 'default';
    let currentLabel = '';
    let activeElement = null;
    let dismissedElement = null;

    const applyCursorState = (mode, label) => {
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

    const hideCursor = () => {
      isVisible = false;
      loopRunning = false;
      cancelAnimationFrame(rafId);
      dismissedElement = null;
      activeElement = null;
      layerRef.current?.classList.remove('is-visible', 'is-pressed');
      applyCursorState('default', '');
    };

    const resolveTarget = (rawTarget) => {
      const el = rawTarget instanceof Element ? rawTarget : null;

      if (dismissedElement && (!el || !dismissedElement.contains(el))) {
        dismissedElement = null;
      }

      if (!el) {
        activeElement = null;
        applyCursorState('default', '');
        return;
      }

      if (dismissedElement && dismissedElement.contains(el)) {
        activeElement = dismissedElement;
        applyCursorState('default', '');
        return;
      }

      const target = getCursorTarget(el);
      activeElement = target.element;
      applyCursorState(target.mode, target.label);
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

      // Stop requesting frames when the ring reaches the pointer.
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

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse' || !isDesktopPointerAllowed()) {
        touchSuppressed = e.pointerType !== 'mouse';
        if (isVisible) hideCursor();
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
      hideCursor();
    };

    function dismissLabel(e) {
      if (touchSuppressed || !isDesktopPointerAllowed()) return;
      const el = e.target instanceof Element ? e.target : null;
      const clickedTarget =
        el?.closest('[data-cursor-label], button, a, [role="tab"], [role="button"]') ??
        activeElement;
      if (clickedTarget) {
        dismissedElement = clickedTarget;
        applyCursorState('default', '');
      }
    }

    const onMouseUp = () => {
      layerRef.current?.classList.remove('is-pressed');
    };

    function onMouseDown(event) {
      if (touchSuppressed || !isDesktopPointerAllowed()) return;
      layerRef.current?.classList.add('is-pressed');
      dismissLabel(event);
    }

    const onResize = () => {
      if (!isDesktopPointerAllowed() && isVisible) {
        hideCursor();
      }
    };

    const onMouseLeave = () => {
      hideCursor();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    window.addEventListener('click', dismissLabel, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('click', dismissLabel);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div ref={layerRef} className="interactive-cursor-layer" data-mode="default" aria-hidden="true">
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
