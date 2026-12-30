import test from 'node:test';
import assert from 'node:assert/strict';
import { computeNextCharDelayMs, computeTypewriterState } from './typewriter.js';

test('computeTypewriterState slices line 1 then line 2 progressively without gibberish', () => {
  const l1 = 'Hi, I’m Lakshya';
  const l2 = 'Mishra.';

  const start = computeTypewriterState(l1, l2, 0);
  assert.deepEqual(start, { line1: '', line2: '', activeLine: 1, done: false });

  const mid1 = computeTypewriterState(l1, l2, 7);
  assert.deepEqual(mid1, { line1: 'Hi, I’m', line2: '', activeLine: 1, done: false });

  const end1 = computeTypewriterState(l1, l2, l1.length);
  assert.deepEqual(end1, { line1: l1, line2: '', activeLine: 1, done: false });

  const mid2 = computeTypewriterState(l1, l2, l1.length + 3);
  assert.deepEqual(mid2, { line1: l1, line2: 'Mis', activeLine: 2, done: false });

  const done = computeTypewriterState(l1, l2, l1.length + l2.length + 5);
  assert.deepEqual(done, { line1: l1, line2: l2, activeLine: 2, done: true });
});

test('computeNextCharDelayMs pauses naturally on comma and line break', () => {
  const l1 = 'Hi, I’m Lakshya';
  const l2 = 'Mishra.';

  assert.equal(computeNextCharDelayMs(l1, l2, 0), 260);
  // After comma at index 2 (prevChar === ',')
  assert.ok(computeNextCharDelayMs(l1, l2, 3, 76) >= 200);
  // At line break boundary
  assert.equal(computeNextCharDelayMs(l1, l2, l1.length, 76), 220);
  // Regular letter
  assert.equal(computeNextCharDelayMs(l1, l2, 1, 76), 76);
  // Complete
  assert.equal(computeNextCharDelayMs(l1, l2, l1.length + l2.length, 76), 0);
});
