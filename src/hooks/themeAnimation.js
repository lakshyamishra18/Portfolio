export function animateReveal(button, isToDark) {
  const rect = button?.getBoundingClientRect();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 60;
  const y = rect ? rect.top + rect.height / 2 : 34;

  const endRadius =
    Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) * 1.05;
  const durationMs = 460;
  const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';

  const small = 'circle(0px at ' + x + 'px ' + y + 'px)';
  const large = 'circle(' + endRadius + 'px at ' + x + 'px ' + y + 'px)';
  return document.documentElement.animate(
    { clipPath: isToDark ? [large, small] : [small, large] },
    {
      duration: durationMs,
      easing,
      fill: 'forwards',
      pseudoElement: isToDark ? '::view-transition-old(root)' : '::view-transition-new(root)',
    },
  );
}
