import React, { useEffect, useLayoutEffect, useRef } from 'react';
// Styles: ./AmbientMotionCanvas.css (loaded in <head> via src/styles/app.css)

interface AmbientMotionCanvasProps {
  theme: 'dark' | 'light';
}

interface StarMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  twinkleSpeed: number;
  baseAlpha: number;
  depth: number;
  isSparkle: boolean;
  tint: 0 | 1; // 0 = cyan/sapphire, 1 = indigo
}

interface OrbitalTrack {
  cxRatio: number;
  cyRatio: number;
  radiusRatio: number;
  angle: number;
  angularSpeed: number;
  arcSpan: number;
  satelliteAngle: number;
}

/**
 * Draws a crisp 4-point celestial sparkle star (`✦`) centered at (x, y).
 */
function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  innerR: number
) {
  ctx.beginPath();
  ctx.moveTo(x, y - outerR);
  ctx.quadraticCurveTo(x + innerR, y - innerR, x + outerR, y);
  ctx.quadraticCurveTo(x + innerR, y + innerR, x, y + outerR);
  ctx.quadraticCurveTo(x - innerR, y + innerR, x - outerR, y);
  ctx.quadraticCurveTo(x - innerR, y - innerR, x, y - outerR);
  ctx.closePath();
  ctx.fill();
}

/**
 * Dual-Theme Celestial Starfield, 4-Point Astronomical Sparkles & Orbital Canvas:
 * - Crisp HiDPI (up to 1.5x) starlight motes, 4-point diamond stars, gossamer
 *   constellation threads, and sweeping orbital tracks clearly visible in BOTH
 *   Dark and Light themes.
 * - Starts on idle after first paint and pauses immediately during active scroll
 *   or theme View Transitions so scrolling stays 100% lag-free.
 */
export const AmbientMotionCanvas: React.FC<AmbientMotionCanvasProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  const redrawOnThemeRef = useRef<(() => void) | null>(null);
  themeRef.current = theme;

  // Synchronously repaint stars in the new theme palette during flushSync View Transition capture
  useLayoutEffect(() => {
    themeRef.current = theme;
    redrawOnThemeRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isCompactTouch = width <= 1100 || isCoarsePointer;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let idleStartId = 0;
    let usesIdleCallback = false;

    const pointer = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      active: false,
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isCompactTouch = width <= 1100 || isCoarsePointer;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const orbits: OrbitalTrack[] = [
      {
        cxRatio: 0.88,
        cyRatio: 0.2,
        radiusRatio: 0.36,
        angle: 0.4,
        angularSpeed: 0.0012,
        arcSpan: Math.PI * 0.52,
        satelliteAngle: 1.1,
      },
      {
        cxRatio: 0.1,
        cyRatio: 0.82,
        radiusRatio: 0.31,
        angle: 2.2,
        angularSpeed: -0.00095,
        arcSpan: Math.PI * 0.6,
        satelliteAngle: 3.4,
      },
    ];

    // Stratified grid seeding so stars distribute evenly across the whole screen (never clumped)
    const moteCount = width < 640 ? 22 : width < 1024 ? 32 : 46;
    const cols = width < 640 ? 4 : width < 1024 ? 6 : 8;
    const rows = Math.ceil(moteCount / cols);

    const motes: StarMote[] = Array.from({ length: moteCount }, (_, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cellW = width / cols;
      const cellH = height / Math.max(1, rows);
      const depth = 0.45 + Math.random() * 0.75;
      // Every 4th star is a crisp 4-point astronomical sparkle star
      const isSparkle = idx % 4 === 0;
      return {
        x: col * cellW + cellW * (0.12 + Math.random() * 0.76),
        y: row * cellH + cellH * (0.12 + Math.random() * 0.76),
        vx: (Math.random() - 0.45) * 0.14 * depth,
        vy: (-0.06 - Math.random() * 0.13) * depth,
        radius: isSparkle ? 3.4 + Math.random() * 1.9 : 1.25 + Math.random() * 1.35,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.0012 + Math.random() * 0.0016,
        baseAlpha: isSparkle ? 0.58 + Math.random() * 0.26 : 0.38 + Math.random() * 0.32,
        depth,
        isSparkle,
        tint: idx % 3 === 0 ? 1 : 0,
      };
    });

    const moteScreenX = new Float32Array(moteCount);
    const moteScreenY = new Float32Array(moteCount);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        pointer.tx = e.clientX;
        pointer.ty = e.clientY;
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
    let isActivelyScrolling = false;
    let scrollResumeTimer = 0;
    const onScroll = () => {
      const curr = window.scrollY;
      scrollVelocity = Math.max(-14, Math.min(14, (curr - lastScrollY) * 0.18));
      lastScrollY = curr;
      isActivelyScrolling = true;
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = 0;
      }
      if (scrollResumeTimer) window.clearTimeout(scrollResumeTimer);
      scrollResumeTimer = window.setTimeout(() => {
        isActivelyScrolling = false;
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

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    const drawFrame = (now: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const primaryStar = isDark ? '#E0F2FE' : '#1D4ED8';
      const indigoStar = isDark ? '#C7D2FE' : '#4338CA';
      const haloPrimary = isDark ? '#7DD3FC' : '#2563EB';
      const haloIndigo = isDark ? '#818CF8' : '#4F46E5';
      const orbitColor = isDark ? '#93C5FD' : '#1E40AF';
      const satColor = isDark ? '#E0F2FE' : '#1D4ED8';

      const parallaxX = pointer.active
        ? (pointer.x / Math.max(width, 1) - 0.5) * 12
        : Math.sin(now * 0.00022) * 5;
      const parallaxY = pointer.active
        ? (pointer.y / Math.max(height, 1) - 0.5) * 12
        : Math.cos(now * 0.00018) * 4;

      scrollVelocity *= Math.pow(0.88, dt);

      // 1. Advance star positions first so constellation threads connect exact star centers
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx * dt;
        m.y += (m.vy - scrollVelocity * 0.06 * m.depth) * dt;
        if (m.y < -14) {
          m.y = height + 14;
          m.x = Math.random() * width;
        } else if (m.y > height + 14) {
          m.y = -14;
        }
        if (m.x < -14) m.x = width + 14;
        else if (m.x > width + 14) m.x = -14;

        moteScreenX[i] = m.x - parallaxX * m.depth * 0.26;
        moteScreenY[i] = m.y - parallaxY * m.depth * 0.26;
      }

      // 2. Gossamer constellation threads connecting nearby stars
      if (width >= 640) {
        const linkDist = width < 1024 ? 135 : 162;
        const linkDistSq = linkDist * linkDist;
        ctx.lineWidth = isDark ? 0.7 : 0.85;
        ctx.strokeStyle = orbitColor;
        for (let i = 0; i < motes.length; i++) {
          for (let step = 1; step <= 3; step++) {
            const j = (i + step) % motes.length;
            const dx = moteScreenX[i] - moteScreenX[j];
            const dy = moteScreenY[i] - moteScreenY[j];
            const dSq = dx * dx + dy * dy;
            if (dSq < linkDistSq) {
              const strength = 1 - Math.sqrt(dSq) / linkDist;
              ctx.globalAlpha = strength * (isDark ? 0.095 : 0.165);
              ctx.beginPath();
              ctx.moveTo(moteScreenX[i], moteScreenY[i]);
              ctx.lineTo(moteScreenX[j], moteScreenY[j]);
              ctx.stroke();
            }
          }
        }
      }

      // 3. Render twinkling round starlight motes & 4-point astronomical sparkle stars
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const sx = moteScreenX[i];
        const sy = moteScreenY[i];

        // Subtle interactive cursor proximity boost on desktop
        let cursorBoost = 0;
        if (pointer.active) {
          const dx = sx - pointer.x;
          const dy = sy - pointer.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < 32400) {
            cursorBoost = (1 - Math.sqrt(dSq) / 180) * 0.28;
          }
        }

        const twinkle = 0.56 + 0.44 * Math.sin(now * m.twinkleSpeed + m.phase);
        const rawAlpha = Math.min(0.92, m.baseAlpha * twinkle + cursorBoost);
        const alpha = isDark ? rawAlpha * 0.86 : rawAlpha * 0.94;
        const starFill = m.tint === 1 ? indigoStar : primaryStar;
        const haloFill = m.tint === 1 ? haloIndigo : haloPrimary;

        if (m.isSparkle) {
          // Soft outer star aura
          ctx.fillStyle = haloFill;
          ctx.globalAlpha = alpha * (isDark ? 0.2 : 0.22);
          ctx.beginPath();
          ctx.arc(sx, sy, m.radius * 1.65, 0, Math.PI * 2);
          ctx.fill();

          // Crisp 4-point diamond sparkle star
          ctx.fillStyle = starFill;
          ctx.globalAlpha = alpha;
          const pulseR = m.radius * (0.9 + twinkle * 0.22);
          drawFourPointStar(ctx, sx, sy, pulseR, pulseR * 0.24);
        } else {
          // Soft ambient halo around larger motes so they stand out crisply in Light & Dark
          if (m.radius > 1.7) {
            ctx.fillStyle = haloFill;
            ctx.globalAlpha = alpha * (isDark ? 0.18 : 0.2);
            ctx.beginPath();
            ctx.arc(sx, sy, m.radius * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = starFill;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(sx, sy, isDark ? m.radius : m.radius * 1.12, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Background architectural orbital tracks & satellites
      const minDim = Math.min(width, height);
      for (let i = 0; i < orbits.length; i++) {
        const o = orbits[i];
        o.angle += o.angularSpeed * dt;
        o.satelliteAngle += o.angularSpeed * 1.6 * dt;

        const cx = width * o.cxRatio - parallaxX * (0.22 + i * 0.1);
        const cy = height * o.cyRatio - parallaxY * (0.22 + i * 0.1);
        const r = minDim * o.radiusRatio;

        // Base full orbital track
        ctx.lineWidth = isDark ? 0.95 : 1.15;
        ctx.globalAlpha = isDark ? 0.075 : 0.16;
        ctx.strokeStyle = orbitColor;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        // Highlighted active arc sweep
        ctx.lineWidth = isDark ? 1.15 : 1.5;
        ctx.globalAlpha = isDark ? 0.19 : 0.35;
        ctx.beginPath();
        ctx.arc(cx, cy, r, o.angle, o.angle + o.arcSpan);
        ctx.stroke();

        // Gliding orbital satellite + soft halo
        const satX = cx + Math.cos(o.satelliteAngle) * r;
        const satY = cy + Math.sin(o.satelliteAngle) * r;
        ctx.fillStyle = satColor;
        ctx.globalAlpha = isDark ? 0.18 : 0.22;
        ctx.beginPath();
        ctx.arc(satX, satY, 6.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = isDark ? 0.62 : 0.78;
        ctx.beginPath();
        ctx.arc(satX, satY, isDark ? 2.3 : 2.7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    redrawOnThemeRef.current = () => {
      drawFrame(performance.now(), 0);
    };

    let yieldTimer = 0;
    let lastDrawTimestamp = 0;

    const render = (now: number) => {
      animationId = 0;
      if (!isVisible || isActivelyScrolling) return;

      if (document.documentElement.classList.contains('is-view-transitioning')) {
        yieldTimer = window.setTimeout(() => {
          lastTime = performance.now();
          if (isVisible && !prefersReduced && !animationId) {
            animationId = requestAnimationFrame(render);
          }
        }, 90);
        return;
      }

      const minInterval = isCompactTouch ? 44 : 33;
      if (now - lastDrawTimestamp < minInterval) {
        animationId = requestAnimationFrame(render);
        return;
      }
      lastDrawTimestamp = now;

      const rawDt = now - lastTime;
      lastTime = now;
      const dt = Math.min(2.2, Math.max(0.25, rawDt / 16.667));

      if (pointer.active) {
        pointer.x += (pointer.tx - pointer.x) * Math.min(1, 0.18 * dt);
        pointer.y += (pointer.ty - pointer.y) * Math.min(1, 0.18 * dt);
      }

      drawFrame(now, dt);

      if (!prefersReduced) {
        animationId = requestAnimationFrame(render);
      }
    };

    const startCanvas = () => {
      lastTime = performance.now();
      drawFrame(lastTime, 1);
      if (!prefersReduced) {
        animationId = requestAnimationFrame(render);
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      usesIdleCallback = true;
      idleStartId = win.requestIdleCallback(startCanvas, { timeout: 180 });
    } else {
      idleStartId = window.setTimeout(startCanvas, 50);
    }

    return () => {
      redrawOnThemeRef.current = null;
      cancelAnimationFrame(animationId);
      if (idleStartId) {
        if (usesIdleCallback) {
          win.cancelIdleCallback?.(idleStartId);
        } else {
          window.clearTimeout(idleStartId);
        }
      }
      if (yieldTimer) window.clearTimeout(yieldTimer);
      if (scrollResumeTimer) window.clearTimeout(scrollResumeTimer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-motion-canvas" aria-hidden="true" />;
};
