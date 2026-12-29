/**
 * Pure math utilities for 1:1 scroll-scrubbed choreography,
 * layered depth parallax, active-section tracking, and portrait optical tilt.
 */

export interface SectionMeasure {
  id: string;
  top: number;
}

export interface PortraitTilt {
  rotX: number;
  rotY: number;
  shiftX: number;
  shiftY: number;
  glintX: number;
  glintY: number;
}

export interface Scroll3DTransform {
  rotateX: number;
  rotateY: number;
  translateX: number;
  translateY: number;
  scale: number;
}

export interface Scroll3DOptions {
  maxRotateX?: number;
  maxRotateY?: number;
  maxTranslateX?: number;
  maxTranslateY?: number;
  minScale?: number;
  directionX?: -1 | 0 | 1;
}

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes normalized document scroll progress in [0, 1].
 */
export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const maxScroll = Math.max(0, scrollHeight - clientHeight);
  if (maxScroll <= 0) return 0;
  return clamp(scrollY / maxScroll, 0, 1);
}

/**
 * Computes continuous reveal progress [0, 1] for a section as its top crosses
 * from `startRatio` of viewport height up to `endRatio` of viewport height.
 */
export function computeSectionRevealProgress(
  sectionTop: number,
  viewportHeight: number,
  startRatio = 0.96,
  endRatio = 0.34
): number {
  if (viewportHeight <= 0) return 1;
  const startY = viewportHeight * startRatio;
  const endY = viewportHeight * endRatio;
  const span = startY - endY;
  if (span <= 0) return 1;
  return clamp((startY - sectionTop) / span, 0, 1);
}

/**
 * Computes signed normalized distance from viewport center in [-1, 1].
 *  -  0  => element center aligns with viewport center (dead-level reading state)
 *  - +1  => element is entering from below the viewport
 *  - -1  => element has scrolled above the viewport
 */
export function computeViewportFocus(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  if (viewportHeight <= 0) return 0;
  const elCenter = rectTop + Math.min(rectHeight, viewportHeight) * 0.5;
  const viewCenter = viewportHeight * 0.52;
  const halfRange = Math.max(240, viewportHeight * 0.72);
  return clamp((elCenter - viewCenter) / halfRange, -1, 1);
}

/**
 * Computes smooth, bounded 3D scroll-linked focal transforms that lock cleanly
 * to a level reading plane inside the comfort deadzone (zero PPT fly-in).
 */
export function compute3DScrollStage(
  focus: number,
  options: Scroll3DOptions = {}
): Scroll3DTransform {
  const {
    maxRotateX = 5,
    maxRotateY = 0,
    maxTranslateX = 0,
    maxTranslateY = 12,
    minScale = 0.97,
    directionX = 0,
  } = options;

  const clamped = clamp(focus, -1, 1);
  const deadzone = 0.16;
  const abs = Math.abs(clamped);
  const effective = abs <= deadzone ? 0 : (abs - deadzone) / (1 - deadzone);
  const eased = effective * effective * (3 - 2 * effective); // smoothstep
  const entryBias = clamped > 0 ? eased : eased * 0.32;

  return {
    rotateX: Number((entryBias * maxRotateX * (clamped >= 0 ? 1 : -0.45)).toFixed(2)),
    rotateY: Number((entryBias * maxRotateY * (directionX || 1)).toFixed(2)),
    translateX: Number((entryBias * maxTranslateX * directionX).toFixed(2)),
    translateY: Number((entryBias * maxTranslateY * (clamped >= 0 ? 1 : -0.35)).toFixed(2)),
    scale: Number((1 - entryBias * (1 - minScale)).toFixed(4)),
  };
}

/**
 * Continuous 1:1 depth parallax offset in [-maxOffset, +maxOffset] px.
 * Positive when element is below center, 0 at center, negative above center.
 */
export function computeScrollParallax(focus: number, maxOffset: number): number {
  const clamped = clamp(focus, -1, 1);
  return Number((clamped * maxOffset).toFixed(2));
}

/**
 * Scroll-scrubbed progress [0, 1] for editorial headings & subtitles.
 * Reaches 1 cleanly by upper-middle viewport so headings lock sharp before reading.
 */
export function computeHeadingScrollReveal(
  rectTop: number,
  viewportHeight: number
): number {
  const raw = computeSectionRevealProgress(rectTop, viewportHeight, 0.98, 0.54);
  return Number((raw * raw * (3 - 2 * raw)).toFixed(3));
}

/**
 * Computes individual step energy [0, 1] along a sequential scroll-lit pipeline
 * as `pipeProgress` sweeps from 0 to 1 across `totalSteps` nodes.
 */
export function computePipelineStepEnergy(
  pipeProgress: number,
  stepIndex: number,
  totalSteps: number
): number {
  if (totalSteps <= 1) return clamp(pipeProgress, 0, 1);
  const p = clamp(pipeProgress, 0, 1);
  const stepStart = (stepIndex / totalSteps) * 0.78;
  const stepSpan = 0.34;
  const local = clamp((p - stepStart) / stepSpan, 0, 1);
  return Number((local * local * (3 - 2 * local)).toFixed(3));
}

/**
 * Determines which section ID is currently active for navbar highlighting.
 */
export function resolveActiveSectionId(
  measures: SectionMeasure[],
  viewportHeight: number,
  scrollY: number,
  maxScroll: number
): string {
  if (measures.length === 0) return '';
  if (maxScroll > 0 && scrollY >= maxScroll - 48) {
    return measures[measures.length - 1].id;
  }

  const threshold = Math.min(viewportHeight * 0.36, 280);
  let active = '';
  for (const item of measures) {
    if (item.top <= threshold) {
      active = item.id;
    }
  }
  return active;
}

/**
 * Computes bounded 3D gyroscopic tilt and specular lens highlight coordinates
 * for the Hero orbital portrait frame based on pointer position.
 */
export function computePortraitTilt(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number }
): PortraitTilt {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotX: 0, rotY: 0, shiftX: 0, shiftY: 0, glintX: 34, glintY: 24 };
  }

  const nx = clamp((clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
  const ny = clamp((clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);

  return {
    rotX: Number((-ny * 10).toFixed(2)),
    rotY: Number((nx * 10).toFixed(2)),
    shiftX: Number((nx * 10).toFixed(2)),
    shiftY: Number((ny * 10).toFixed(2)),
    glintX: Number(clamp(50 + nx * 64, 16, 84).toFixed(1)),
    glintY: Number(clamp(50 + ny * 64, 14, 86).toFixed(1)),
  };
}

/**
 * Computes mobile thumb-scroll reading focus intensity in [0, 1].
 * Peaks at 1.0 when a card's vertical center aligns with the mobile reading sweet-spot
 * (~46% of viewport height) and falls off smoothly to 0 outside the active band.
 */
export function computeMobileCenterFocus(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  if (viewportHeight <= 0 || rectHeight <= 0) return 0;
  const cardCenter = rectTop + Math.min(rectHeight, viewportHeight * 0.85) * 0.5;
  const sweetSpot = viewportHeight * 0.46;
  const bandRadius = Math.max(150, viewportHeight * 0.42);
  const raw = 1 - Math.abs(cardCenter - sweetSpot) / bandRadius;
  const clamped = clamp(raw, 0, 1);
  return Number((clamped * clamped * (3 - 2 * clamped)).toFixed(3));
}

/**
 * Resolves the active card index for a touch-swipe horizontal snap deck.
 */
export function resolveCarouselActiveIndex(
  scrollLeft: number,
  stepWidth: number,
  totalItems: number
): number {
  if (totalItems <= 1 || stepWidth <= 0) return 0;
  const rawIndex = Math.round(Math.max(0, scrollLeft) / stepWidth);
  return clamp(rawIndex, 0, totalItems - 1);
}

export type DeviceTier = 'mobile' | 'tablet' | 'desktop';

/**
 * Classifies viewport & pointer input into mobile (<=600px), tablet (601-1100px
 * or touch-first tablets up to 1180px), or desktop (>=1101px with fine pointer).
 */
export function resolveDeviceTier(
  viewportWidth: number,
  isCoarsePointer = false
): DeviceTier {
  if (viewportWidth <= 600) return 'mobile';
  if (viewportWidth <= 1100 || (isCoarsePointer && viewportWidth <= 1180)) {
    return 'tablet';
  }
  return 'desktop';
}


