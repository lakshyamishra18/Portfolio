import { useEffect, useLayoutEffect, useRef } from 'react';
import { createStars } from './stars.js';
import { createOrbits } from './orbits.js';
import { drawFrame } from './drawFrame.js';

export const BackgroundCanvas = ({ theme }) => {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const redrawOnThemeRef = useRef(null);

  // Repaint before the browser captures the new theme.
  useLayoutEffect(() => {
    themeRef.current = theme;
    redrawOnThemeRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedMotion.matches;
    const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isCompactTouch = width <= 1100 || isCoarsePointer;
    let idleStartId = 0;
    let usesIdleCallback = false;

    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isCompactTouch = width <= 1100 || isCoarsePointer;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redrawOnThemeRef.current?.();
    };

    resize();

    const stars = createStars(width, height);
    const orbits = createOrbits();

    const onPointerMove = (e) => {
      if (prefersReduced) return;
      if (e.pointerType === 'mouse') {
        pointer.targetX = e.clientX;
        pointer.targetY = e.clientY;
        if (!pointer.active) {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
        }
        pointer.active = true;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let isScrolling = false;
    let scrollResumeTimer = 0;
    // Pause animation during scrolling and resume after the last scroll event.
    const onScroll = () => {
      const scrollY = window.scrollY;
      scrollVelocity = Math.max(-14, Math.min(14, (scrollY - lastScrollY) * 0.18));
      lastScrollY = scrollY;
      isScrolling = true;
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = 0;
      }
      if (scrollResumeTimer) window.clearTimeout(scrollResumeTimer);
      scrollResumeTimer = window.setTimeout(() => {
        isScrolling = false;
        lastTime = performance.now();
        if (isVisible && !prefersReduced && !animationId) {
          animationId = requestAnimationFrame(render);
        }
      }, 120);
    };

    let isVisible = !document.hidden;
    let lastTime = performance.now();

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && !prefersReduced) {
        lastTime = performance.now();
        cancelAnimationFrame(animationId);
        animationId = requestAnimationFrame(render);
      }
    };

    function onMotionChange() {
      prefersReduced = reducedMotion.matches;
      if (prefersReduced) {
        cancelAnimationFrame(animationId);
        animationId = 0;
        pointer.active = false;
      } else {
        onVisibilityChange();
      }
    }

    reducedMotion.addEventListener('change', onMotionChange);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    function paint(now, dt) {
      scrollVelocity *= Math.pow(0.88, dt);
      drawFrame(ctx, {
        width,
        height,
        theme: themeRef.current,
        pointer,
        stars,
        orbits,
        scrollVelocity,
        now,
        dt,
      });
    }

    redrawOnThemeRef.current = () => {
      paint(performance.now(), 0);
    };

    let transitionTimer = 0;
    let lastDrawTimestamp = 0;

    const render = (now) => {
      animationId = 0;
      if (!isVisible || isScrolling || prefersReduced) return;

      if (document.documentElement.classList.contains('is-view-transitioning')) {
        transitionTimer = window.setTimeout(() => {
          lastTime = performance.now();
          if (isVisible && !prefersReduced && !animationId) {
            animationId = requestAnimationFrame(render);
          }
        }, 90);
        return;
      }

      const minInterval = isCompactTouch ? 44 : 24;
      if (now - lastDrawTimestamp < minInterval) {
        animationId = requestAnimationFrame(render);
        return;
      }
      lastDrawTimestamp = now;

      const rawDt = now - lastTime;
      lastTime = now;
      const dt = Math.min(2.2, Math.max(0.25, rawDt / 16.667));

      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * Math.min(1, 0.18 * dt);
        pointer.y += (pointer.targetY - pointer.y) * Math.min(1, 0.18 * dt);
      }

      paint(now, dt);

      if (!prefersReduced) {
        animationId = requestAnimationFrame(render);
      }
    };

    const startCanvas = () => {
      lastTime = performance.now();
      paint(lastTime, 1);
      if (!prefersReduced) {
        animationId = requestAnimationFrame(render);
      }
    };

    if (typeof window.requestIdleCallback === 'function') {
      usesIdleCallback = true;
      idleStartId = window.requestIdleCallback(startCanvas, { timeout: 180 });
    } else {
      idleStartId = window.setTimeout(startCanvas, 50);
    }

    return () => {
      redrawOnThemeRef.current = null;
      cancelAnimationFrame(animationId);
      if (idleStartId) {
        if (usesIdleCallback) {
          window.cancelIdleCallback?.(idleStartId);
        } else {
          window.clearTimeout(idleStartId);
        }
      }
      if (transitionTimer) window.clearTimeout(transitionTimer);
      if (scrollResumeTimer) window.clearTimeout(scrollResumeTimer);
      reducedMotion.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-motion-canvas" aria-hidden="true" />;
};
