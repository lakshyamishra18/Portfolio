import assert from 'node:assert/strict';
import test from 'node:test';
import { sendMessage, validateField } from './contact.js';

const draft = { name: ' Test ', email: ' test@example.com ', message: ' Hello ' };

test('validation rejects blank fields and malformed addresses', () => {
  for (const field of Object.keys(draft)) {
    assert.ok(validateField(field, '  '));
    assert.equal(validateField(field, draft[field]), '');
  }
  assert.ok(validateField('email', 'missing-domain@'));
});

test('delivery sends trimmed fields and requires a positive acknowledgement', async (t) => {
  const request = t.mock.method(globalThis, 'fetch', async () => Response.json({ ok: true }));
  await sendMessage(draft);
  const options = request.mock.calls[0].arguments[1];
  assert.equal(options.method, 'POST');
  assert.equal(options.body.get('message'), 'Hello');
  assert.equal(options.body.get('name'), 'Test');
  assert.equal(options.body.get('email'), 'test@example.com');
  for (const response of [
    Response.json({ ok: false }), Response.json({}), new Response('Unavailable'),
    Response.json({ ok: true }, { status: 503 }),
  ]) {
    request.mock.mockImplementation(async () => response);
    await assert.rejects(sendMessage(draft));
  }
});
