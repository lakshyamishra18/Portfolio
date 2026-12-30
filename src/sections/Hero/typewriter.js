// Split the visible characters across the two lines.
export function computeTypewriterState(fullLine1, fullLine2, charIndex) {
  const total = fullLine1.length + fullLine2.length;
  const visibleCount = Math.max(0, Math.min(total, Math.floor(charIndex)));

  if (visibleCount <= fullLine1.length) {
    return {
      line1: fullLine1.slice(0, visibleCount),
      line2: '',
      activeLine: 1,
      done: visibleCount >= total,
    };
  }

  const line2Count = visibleCount - fullLine1.length;
  return {
    line1: fullLine1,
    line2: fullLine2.slice(0, line2Count),
    activeLine: 2,
    done: visibleCount >= total,
  };
}

// Pause at punctuation and between lines.
export function computeNextCharDelayMs(fullLine1, fullLine2, currentIndex, baseCharMs = 76) {
  const total = fullLine1.length + fullLine2.length;
  if (currentIndex <= 0) return 260;
  if (currentIndex >= total) return 0;

  if (currentIndex === fullLine1.length) {
    return 220;
  }

  const prevChar =
    currentIndex <= fullLine1.length
      ? fullLine1[currentIndex - 1]
      : fullLine2[currentIndex - fullLine1.length - 1];

  if (prevChar === ',' || prevChar === '.') return Math.round(baseCharMs * 2.8);
  if (prevChar === ' ') return Math.round(baseCharMs * 1.15);
  return baseCharMs;
}
