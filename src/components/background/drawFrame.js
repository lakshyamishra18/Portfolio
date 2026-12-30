import { drawConnections, drawStars } from './stars.js';
import { drawOrbits } from './orbits.js';

export function drawFrame(
  ctx,
  { width, height, theme, pointer, stars, orbits, scrollVelocity, now, dt },
) {
  ctx.clearRect(0, 0, width, height);

  const isDark = theme === 'dark';
  const orbitColor = isDark ? '#93C5FD' : '#1E40AF';

  const parallaxX = pointer.active
    ? (pointer.x / Math.max(width, 1) - 0.5) * 12
    : Math.sin(now * 0.00022) * 5;
  const parallaxY = pointer.active
    ? (pointer.y / Math.max(height, 1) - 0.5) * 12
    : Math.cos(now * 0.00018) * 4;

  // Move the stars before drawing the lines between them.
  for (let i = 0; i < stars.length; i++) {
    const star = stars[i];
    star.x += star.vx * dt;
    star.y += (star.vy - scrollVelocity * 0.06 * star.depth) * dt;
    if (star.y < -14) {
      star.y = height + 14;
      star.x = Math.random() * width;
    } else if (star.y > height + 14) {
      star.y = -14;
    }
    if (star.x < -14) star.x = width + 14;
    else if (star.x > width + 14) star.x = -14;

    star.screenX = star.x - parallaxX * star.depth * 0.26;
    star.screenY = star.y - parallaxY * star.depth * 0.26;
  }

  drawConnections(ctx, stars, width, isDark, orbitColor);
  drawStars(ctx, stars, pointer, now, isDark);
  drawOrbits(ctx, orbits, { width, height, parallaxX, parallaxY, dt, isDark, orbitColor });
  ctx.globalAlpha = 1;
}
