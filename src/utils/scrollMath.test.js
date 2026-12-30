import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  computeScrollProgress,
  computeSectionRevealProgress,
  computeViewportFocus,
  compute3DScrollStage,
  computeScrollParallax,
  computeHeadingScrollReveal,
  computePipelineStepEnergy,
  resolveActiveSectionId,
  computePortraitTilt,
  computeMobileCenterFocus,
  resolveCarouselActiveIndex,
  resolveDeviceTier,
} from './scrollMath.js';

test('clamp constrains values within bounds and handles NaN', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-2, 0, 10), 0);
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(Number.NaN, 2, 8), 2);
});

test('computeScrollProgress returns accurate [0, 1] ratio', () => {
  assert.equal(computeScrollProgress(0, 4000, 1000), 0);
  assert.equal(computeScrollProgress(1500, 4000, 1000), 0.5);
  assert.equal(computeScrollProgress(3500, 4000, 1000), 1);
  assert.equal(computeScrollProgress(100, 900, 1000), 0);
});

test('computeSectionRevealProgress transitions smoothly from 0 to 1 without stalling', () => {
  const vh = 900;
  assert.equal(computeSectionRevealProgress(900, vh, 0.95, 0.35), 0);
  assert.equal(computeSectionRevealProgress(200, vh, 0.95, 0.35), 1);
  const mid = computeSectionRevealProgress(585, vh, 0.95, 0.35);
  assert.ok(mid > 0.45 && mid < 0.55, `Expected ~0.5, got ${mid}`);
});

test('computeViewportFocus returns 0 at center and bounded [-1, 1] at extremes', () => {
  const vh = 900;
  const centered = computeViewportFocus(268, 400, vh);
  assert.ok(Math.abs(centered) < 0.02, `Expected ~0 at center, got ${centered}`);
  assert.equal(computeViewportFocus(1600, 300, vh), 1);
  assert.equal(computeViewportFocus(-1200, 300, vh), -1);
});

test('compute3DScrollStage stays completely level inside reading deadzone and tilts smoothly on entry', () => {
  const level = compute3DScrollStage(0.08, { maxRotateX: 10, maxTranslateY: 20, minScale: 0.95 });
  assert.equal(level.rotateX, 0);
  assert.equal(level.translateY, 0);
  assert.equal(level.scale, 1);

  const entering = compute3DScrollStage(0.95, {
    maxRotateX: 10,
    maxTranslateY: 20,
    minScale: 0.95,
  });
  assert.ok(entering.rotateX > 8.5 && entering.rotateX <= 10);
  assert.ok(entering.translateY > 17 && entering.translateY <= 20);
  assert.ok(entering.scale >= 0.95 && entering.scale < 0.96);
});

test('computeScrollParallax produces symmetrical depth offsets centered at 0', () => {
  assert.equal(computeScrollParallax(0, 18), 0);
  assert.equal(computeScrollParallax(1, 18), 18);
  assert.equal(computeScrollParallax(-1, 18), -18);
  assert.equal(computeScrollParallax(2, 18), 18);
});

test('computeHeadingScrollReveal eases from 0 at bottom edge to 1 before center', () => {
  assert.equal(computeHeadingScrollReveal(950, 900), 0);
  assert.equal(computeHeadingScrollReveal(400, 900), 1);
  const mid = computeHeadingScrollReveal(684, 900);
  assert.ok(mid > 0.4 && mid < 0.6, `Expected ~0.5, got ${mid}`);
});

test('computePipelineStepEnergy illuminates sequential steps progressively', () => {
  const e0Early = computePipelineStepEnergy(0.2, 0, 3);
  const e2Early = computePipelineStepEnergy(0.2, 2, 3);
  assert.ok(e0Early > 0.5 && e2Early === 0);

  const e2Full = computePipelineStepEnergy(1, 2, 3);
  assert.equal(e2Full, 1);
});

test('resolveActiveSectionId tracks sections and snaps to last section at page bottom', () => {
  const sections = [
    { id: 'about', top: -600 },
    { id: 'skills', top: 120 },
    { id: 'projects', top: 820 },
    { id: 'connect', top: 1450 },
  ];
  assert.equal(resolveActiveSectionId(sections, 900, 700, 2200), 'skills');
  assert.equal(resolveActiveSectionId(sections, 900, 2180, 2200), 'connect');
});

test('computePortraitTilt maps pointer coordinates to clamped tilt and glint percentages', () => {
  const rect = { left: 100, top: 100, width: 300, height: 300 };
  const center = computePortraitTilt(250, 250, rect);
  assert.equal(center.rotX, 0);
  assert.equal(center.rotY, 0);
  assert.equal(center.glintX, 50);
  assert.equal(center.glintY, 50);

  const corner = computePortraitTilt(500, 50, rect);
  assert.equal(corner.rotY, 5);
  assert.equal(corner.rotX, 5);
  assert.ok(corner.glintX <= 84 && corner.glintY >= 14);
});

test('computeMobileCenterFocus peaks at mobile reading sweet-spot and fades cleanly outside band', () => {
  const vh = 844;
  // Sweet spot ~388px; card of height 200 at top=288 has center at 388
  const peak = computeMobileCenterFocus(288, 200, vh);
  assert.ok(peak > 0.99, `Expected near 1.0 at sweet spot, got ${peak}`);

  const farBelow = computeMobileCenterFocus(900, 200, vh);
  assert.equal(farBelow, 0);

  const farAbove = computeMobileCenterFocus(-400, 200, vh);
  assert.equal(farAbove, 0);

  const invalid = computeMobileCenterFocus(100, 0, vh);
  assert.equal(invalid, 0);
});

test('resolveCarouselActiveIndex maps scrollLeft accurately to clamped card index', () => {
  assert.equal(resolveCarouselActiveIndex(0, 320, 4), 0);
  assert.equal(resolveCarouselActiveIndex(310, 320, 4), 1);
  assert.equal(resolveCarouselActiveIndex(650, 320, 4), 2);
  assert.equal(resolveCarouselActiveIndex(1800, 320, 4), 3);
  assert.equal(resolveCarouselActiveIndex(-40, 320, 4), 0);
  assert.equal(resolveCarouselActiveIndex(200, 0, 4), 0);
  assert.equal(resolveCarouselActiveIndex(200, 320, 1), 0);
});

test('resolveDeviceTier cleanly distinguishes mobile, tablet, touch-tablet, and desktop', () => {
  assert.equal(resolveDeviceTier(390, true), 'mobile');
  assert.equal(resolveDeviceTier(600, false), 'mobile');
  assert.equal(resolveDeviceTier(768, false), 'tablet');
  assert.equal(resolveDeviceTier(820, true), 'tablet');
  assert.equal(resolveDeviceTier(1024, false), 'tablet');
  assert.equal(resolveDeviceTier(1100, false), 'tablet');
  assert.equal(resolveDeviceTier(1160, true), 'tablet');
  assert.equal(resolveDeviceTier(1160, false), 'desktop');
  assert.equal(resolveDeviceTier(1440, false), 'desktop');
});
