export const DEFAULT_CIPHER_GLYPHS = '01<>/{}[]λΣ_';

/**
 * Computes a single deterministic cipher-decode frame for developer-style text animations
 * (matching the `lakshya.dev` navbar signature).
 * Preserves whitespace and punctuation so line-wrapping never shifts during decode.
 */
export function computeCipherFrame(
  target: string,
  revealedCount: number,
  frame: number,
  glyphs: string = DEFAULT_CIPHER_GLYPHS
): string {
  if (!target) return '';
  if (revealedCount >= target.length) return target;
  const safeRevealed = Math.max(0, Math.floor(revealedCount));
  const pool = glyphs.length > 0 ? glyphs : DEFAULT_CIPHER_GLYPHS;
  const poolLen = pool.length;

  let out = '';
  for (let i = 0; i < target.length; i += 1) {
    const ch = target[i];
    if (
      i < safeRevealed ||
      ch === ' ' ||
      ch === '.' ||
      ch === ',' ||
      ch === '’' ||
      ch === "'" ||
      ch === '·' ||
      ch === '—' ||
      ch === '-' ||
      ch === '&' ||
      ch === '(' ||
      ch === ')'
    ) {
      out += ch;
    } else if (i < safeRevealed + 7) {
      // Only scramble a crisp leading wave of ~7 characters ahead of the reveal cursor
      // so long headings remain legible while decoding smoothly left-to-right.
      out += pool[(i + frame * 3) % poolLen];
    } else {
      out += ch;
    }
  }
  return out;
}
