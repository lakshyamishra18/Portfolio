import test from 'node:test';
import assert from 'node:assert/strict';
import { boostOrbit } from './orbitBoost.js';

test('a click doubles the speed without replacing the running orbit and settles back to normal', () => {
  const rates = [];
  const orbit = { updatePlaybackRate: (rate) => rates.push(rate) };
  const tick = boostOrbit([orbit], 0);
  tick(0);
  tick(90);
  tick(240);
  tick(600);
  tick(930);
  tick(1400);
  assert.equal(rates[0], 1);
  assert.ok(rates[1] > 1 && rates[1] < 2);
  assert.equal(rates[2], 2);
  assert.equal(rates[3], 2);
  assert.ok(rates[4] > 1 && rates[4] < 2);
  assert.equal(rates[5], 1);
});
