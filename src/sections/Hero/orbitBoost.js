export const BOOST_DURATION = 1200;

export function boostOrbit(animations, startTime, initialRate = 1) {
  return (time) => {
    const elapsed = Math.max(0, time - startTime);
    const rise = Math.min(1, elapsed / 180);
    const fall = Math.min(1, Math.max(0, (elapsed - 600) / (BOOST_DURATION - 600)));
    const peak = initialRate + (2 - initialRate) * (1 - (1 - rise) ** 3);
    const rate = 1 + (peak - 1) * (1 - fall * fall * (3 - 2 * fall));

    // Preserve the current position of each orbit when the speed changes.
    for (const animation of animations) animation.updatePlaybackRate(rate);
    return rate;
  };
}
