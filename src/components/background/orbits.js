export function createOrbits() {
  return [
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
}

export function drawOrbits(
  ctx,
  orbits,
  { width, height, parallaxX, parallaxY, dt, isDark, orbitColor },
) {
  const satelliteColor = isDark ? '#E0F2FE' : '#1D4ED8';

  const minDim = Math.min(width, height);
  for (let i = 0; i < orbits.length; i++) {
    const orbit = orbits[i];
    orbit.angle += orbit.angularSpeed * dt;
    orbit.satelliteAngle += orbit.angularSpeed * 1.6 * dt;

    const cx = width * orbit.cxRatio - parallaxX * (0.22 + i * 0.1);
    const cy = height * orbit.cyRatio - parallaxY * (0.22 + i * 0.1);
    const r = minDim * orbit.radiusRatio;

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
    ctx.arc(cx, cy, r, orbit.angle, orbit.angle + orbit.arcSpan);
    ctx.stroke();

    // Gliding orbital satellite + soft halo
    const satX = cx + Math.cos(orbit.satelliteAngle) * r;
    const satY = cy + Math.sin(orbit.satelliteAngle) * r;
    ctx.fillStyle = satelliteColor;
    ctx.globalAlpha = isDark ? 0.18 : 0.22;
    ctx.beginPath();
    ctx.arc(satX, satY, 6.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = isDark ? 0.62 : 0.78;
    ctx.beginPath();
    ctx.arc(satX, satY, isDark ? 2.3 : 2.7, 0, Math.PI * 2);
    ctx.fill();
  }
}
