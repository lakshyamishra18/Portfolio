export const DEFAULT_CIPHER_GLYPHS = '01<>/{}[]λΣ_';

// Keep punctuation in place while the next seven letters change.
export function computeCipherFrame(target, revealedCount, frame, glyphs = DEFAULT_CIPHER_GLYPHS) {
  if (!target) return '';
  if (revealedCount >= target.length) return target;
  const visibleCount = Math.max(0, Math.floor(revealedCount));
  const punctuation = " .,’'·—-&()";
  const pool = glyphs.length > 0 ? glyphs : DEFAULT_CIPHER_GLYPHS;
  let result = '';

  for (let index = 0; index < target.length; index++) {
    const character = target[index];
    const inWave = index >= visibleCount && index < visibleCount + 7;
    if (inWave && !punctuation.includes(character)) {
      result += pool[(index + frame * 3) % pool.length];
    } else {
      result += character;
    }
  }
  return result;
}
