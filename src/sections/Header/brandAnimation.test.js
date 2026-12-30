import test from 'node:test';
import assert from 'node:assert/strict';
import { computeCipherFrame, DEFAULT_CIPHER_GLYPHS } from './brandAnimation.js';

test('computeCipherFrame returns exact target when revealedCount reaches length', () => {
  assert.equal(computeCipherFrame('lakshya.dev', 11, 20), 'lakshya.dev');
  assert.equal(computeCipherFrame('How I learn.', 50, 12), 'How I learn.');
});

test('computeCipherFrame preserves punctuation, spaces, and string length', () => {
  const input = 'Hi, I’m Lakshya Mishra.';
  const frame = computeCipherFrame(input, 4, 3);
  assert.equal(frame.length, input.length);
  assert.equal(frame[2], ',');
  assert.equal(frame[3], ' ');
  assert.equal(frame[5], '’');
  assert.equal(frame[input.length - 1], '.');
});

test('computeCipherFrame reveals prefix cleanly and scrambles only active leading wave', () => {
  const input = 'Curious by nature, deliberate in craft.';
  const frame = computeCipherFrame(input, 8, 5, DEFAULT_CIPHER_GLYPHS);
  assert.equal(frame.slice(0, 8), 'Curious ');
  // Characters far ahead of the 7-char decode wave remain readable (no wall of unreadable noise)
  assert.equal(frame.slice(20), input.slice(20));
});
