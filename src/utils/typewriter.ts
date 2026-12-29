export interface TypewriterState {
  line1: string;
  line2: string;
  activeLine: 1 | 2;
  done: boolean;
}

/**
 * Pure helper that slices a two-line headline progressively for a calm,
 * authentic typewriter effect without any character scrambling.
 */
export function computeTypewriterState(
  fullLine1: string,
  fullLine2: string,
  charIndex: number
): TypewriterState {
  const total = fullLine1.length + fullLine2.length;
  const clamped = Math.max(0, Math.min(total, Math.floor(charIndex)));

  if (clamped <= fullLine1.length) {
    return {
      line1: fullLine1.slice(0, clamped),
      line2: '',
      activeLine: 1,
      done: clamped >= total,
    };
  }

  const line2Count = clamped - fullLine1.length;
  return {
    line1: fullLine1,
    line2: fullLine2.slice(0, line2Count),
    activeLine: 2,
    done: clamped >= total,
  };
}

/**
 * Returns the delay (ms) before typing the next character so the cadence feels
 * natural and deliberate rather than mechanical or rushed.
 */
export function computeNextCharDelayMs(
  fullLine1: string,
  fullLine2: string,
  currentIndex: number,
  baseCharMs = 76
): number {
  const total = fullLine1.length + fullLine2.length;
  if (currentIndex <= 0) return 260;
  if (currentIndex >= total) return 0;

  // Brief natural pause when moving from line 1 to line 2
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
