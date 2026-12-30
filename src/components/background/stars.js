// Place one star in each grid cell, with a random offset inside the cell.
export function createStars(width, height) {
  const starCount = width < 640 ? 22 : width < 1024 ? 32 : 46;
  const cols = width < 640 ? 4 : width < 1024 ? 6 : 8;
  const rows = Math.ceil(starCount / cols);
  const cellWidth = width / cols;
  const cellHeight = height / rows;

  const stars = Array.from({ length: starCount }, (_, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);

    const depth = 0.45 + Math.random() * 0.75;
    // Draw every fourth star as a diamond.
    const isSparkle = index % 4 === 0;
    return {
      x: col * cellWidth + cellWidth * (0.12 + Math.random() * 0.76),
      y: row * cellHeight + cellHeight * (0.12 + Math.random() * 0.76),
      vx: (Math.random() - 0.45) * 0.14 * depth,
      vy: (-0.06 - Math.random() * 0.13) * depth,
      radius: isSparkle ? 3.4 + Math.random() * 1.9 : 1.25 + Math.random() * 1.35,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.0012 + Math.random() * 0.0016,
      baseAlpha: isSparkle ? 0.58 + Math.random() * 0.26 : 0.38 + Math.random() * 0.32,
      depth,
      isSparkle,
      tint: index % 3 === 0 ? 1 : 0,
    };
  });

  return stars;
}

function drawFourPointStar(ctx, x, y, outerRadius, innerRadius) {
  ctx.beginPath();
  ctx.moveTo(x, y - outerRadius);
  ctx.quadraticCurveTo(x + innerRadius, y - innerRadius, x + outerRadius, y);
  ctx.quadraticCurveTo(x + innerRadius, y + innerRadius, x, y + outerRadius);
  ctx.quadraticCurveTo(x - innerRadius, y + innerRadius, x - outerRadius, y);
  ctx.quadraticCurveTo(x - innerRadius, y - innerRadius, x, y - outerRadius);
  ctx.closePath();
  ctx.fill();
}

export function drawStars(ctx, stars, pointer, now, isDark) {
  const primaryStar = isDark ? '#E0F2FE' : '#1D4ED8';
  const indigoStar = isDark ? '#C7D2FE' : '#4338CA';
  const haloPrimary = isDark ? '#7DD3FC' : '#2563EB';
  const haloIndigo = isDark ? '#818CF8' : '#4F46E5';

  for (let i = 0; i < stars.length; i++) {
    const star = stars[i];
    const screenX = star.screenX;
    const screenY = star.screenY;

    // Brighten stars within 180 pixels of the pointer.
    let cursorBoost = 0;
    if (pointer.active) {
      const dx = screenX - pointer.x;
      const dy = screenY - pointer.y;
      const distanceSquared = dx * dx + dy * dy;
      if (distanceSquared < 32400) {
        cursorBoost = (1 - Math.sqrt(distanceSquared) / 180) * 0.28;
      }
    }

    const twinkle = 0.56 + 0.44 * Math.sin(now * star.twinkleSpeed + star.phase);
    const rawAlpha = Math.min(0.92, star.baseAlpha * twinkle + cursorBoost);
    const alpha = isDark ? rawAlpha * 0.86 : rawAlpha * 0.94;
    const starFill = star.tint === 1 ? indigoStar : primaryStar;
    const haloFill = star.tint === 1 ? haloIndigo : haloPrimary;

    if (star.isSparkle) {
      // Soft outer star aura
      ctx.fillStyle = haloFill;
      ctx.globalAlpha = alpha * (isDark ? 0.2 : 0.22);
      ctx.beginPath();
      ctx.arc(screenX, screenY, star.radius * 1.65, 0, Math.PI * 2);
      ctx.fill();

      // Draw the center of the star.
      ctx.fillStyle = starFill;
      ctx.globalAlpha = alpha;
      const pulseRadius = star.radius * (0.9 + twinkle * 0.22);
      drawFourPointStar(ctx, screenX, screenY, pulseRadius, pulseRadius * 0.24);
    } else {
      // Give larger stars a halo.
      if (star.radius > 1.7) {
        ctx.fillStyle = haloFill;
        ctx.globalAlpha = alpha * (isDark ? 0.18 : 0.2);
        ctx.beginPath();
        ctx.arc(screenX, screenY, star.radius * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = starFill;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(screenX, screenY, isDark ? star.radius : star.radius * 1.12, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawConnections(ctx, stars, width, isDark, orbitColor) {
  if (width >= 640) {
    const linkDistance = width < 1024 ? 135 : 162;
    const linkDistanceSq = linkDistance * linkDistance;
    ctx.lineWidth = isDark ? 0.7 : 0.85;
    ctx.strokeStyle = orbitColor;
    for (let i = 0; i < stars.length; i++) {
      for (let step = 1; step <= 3; step++) {
        const j = (i + step) % stars.length;
        const dx = stars[i].screenX - stars[j].screenX;
        const dy = stars[i].screenY - stars[j].screenY;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared < linkDistanceSq) {
          const strength = 1 - Math.sqrt(distanceSquared) / linkDistance;
          ctx.globalAlpha = strength * (isDark ? 0.095 : 0.165);
          ctx.beginPath();
          ctx.moveTo(stars[i].screenX, stars[i].screenY);
          ctx.lineTo(stars[j].screenX, stars[j].screenY);
          ctx.stroke();
        }
      }
    }
  }
}
