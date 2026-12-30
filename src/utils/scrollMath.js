export function clamp(value, min, max) {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function computeScrollProgress(scrollY, scrollHeight, clientHeight) {
  const maxScroll = Math.max(0, scrollHeight - clientHeight);
  if (maxScroll <= 0) return 0;
  return clamp(scrollY / maxScroll, 0, 1);
}

// Map a section’s position between two viewport heights to a value from 0 to 1.
export function computeSectionRevealProgress(
  sectionTop,
  viewportHeight,
  startRatio = 0.96,
  endRatio = 0.34,
) {
  if (viewportHeight <= 0) return 1;
  const startY = viewportHeight * startRatio;
  const endY = viewportHeight * endRatio;
  const span = startY - endY;
  if (span <= 0) return 1;
  return clamp((startY - sectionTop) / span, 0, 1);
}

// Negative means above the center, positive means below it.
export function computeViewportFocus(rectTop, rectHeight, viewportHeight) {
  if (viewportHeight <= 0) return 0;
  const elementCenter = rectTop + Math.min(rectHeight, viewportHeight) * 0.5;
  const viewCenter = viewportHeight * 0.52;
  const halfRange = Math.max(240, viewportHeight * 0.72);
  return clamp((elementCenter - viewCenter) / halfRange, -1, 1);
}

// Reduce movement near the center so the card stays level while reading.
export function compute3DScrollStage(focus, options = {}) {
  const {
    maxRotateX = 5,
    maxRotateY = 0,
    maxTranslateX = 0,
    maxTranslateY = 12,
    minScale = 0.97,
    directionX = 0,
  } = options;

  const clamped = clamp(focus, -1, 1);
  const stillZone = 0.16;
  const distance = Math.abs(clamped);
  const effective = distance <= stillZone ? 0 : (distance - stillZone) / (1 - stillZone);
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

export function computeScrollParallax(focus, maxOffset) {
  const clamped = clamp(focus, -1, 1);
  return Number((clamped * maxOffset).toFixed(2));
}

export function computeHeadingScrollReveal(rectTop, viewportHeight) {
  const progress = computeSectionRevealProgress(rectTop, viewportHeight, 0.98, 0.54);
  return Number((progress * progress * (3 - 2 * progress)).toFixed(3));
}

export function computePipelineStepEnergy(pipeProgress, stepIndex, totalSteps) {
  if (totalSteps <= 1) return clamp(pipeProgress, 0, 1);
  const progress = clamp(pipeProgress, 0, 1);
  const stepStart = (stepIndex / totalSteps) * 0.78;
  const stepSpan = 0.34;
  const local = clamp((progress - stepStart) / stepSpan, 0, 1);
  return Number((local * local * (3 - 2 * local)).toFixed(3));
}

export function resolveActiveSectionId(measures, viewportHeight, scrollY, maxScroll) {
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

// Map the pointer position to the portrait tilt and highlight.
export function computePortraitTilt(clientX, clientY, rect) {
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

// The most visible card is near 46% of the screen height.
export function computeMobileCenterFocus(rectTop, rectHeight, viewportHeight) {
  if (viewportHeight <= 0 || rectHeight <= 0) return 0;
  const cardCenter = rectTop + Math.min(rectHeight, viewportHeight * 0.85) * 0.5;
  const sweetSpot = viewportHeight * 0.46;
  const bandRadius = Math.max(150, viewportHeight * 0.42);
  const progress = 1 - Math.abs(cardCenter - sweetSpot) / bandRadius;
  const clamped = clamp(progress, 0, 1);
  return Number((clamped * clamped * (3 - 2 * clamped)).toFixed(3));
}

export function resolveCarouselActiveIndex(scrollLeft, stepWidth, totalItems) {
  if (totalItems <= 1 || stepWidth <= 0) return 0;
  const rawIndex = Math.round(Math.max(0, scrollLeft) / stepWidth);
  return clamp(rawIndex, 0, totalItems - 1);
}

// A coarse pointer can indicate a tablet even on a wider screen.
export function resolveDeviceTier(viewportWidth, isCoarsePointer = false) {
  if (viewportWidth <= 600) return 'mobile';
  if (viewportWidth <= 1100 || (isCoarsePointer && viewportWidth <= 1180)) {
    return 'tablet';
  }
  return 'desktop';
}
