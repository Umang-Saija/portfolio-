import test from 'node:test';
import assert from 'node:assert/strict';
import { confirmation, firstName, sendConfirmation } from './email.js';

const base = { name: 'Priya Shah', email: 'priya@example.com', tz: 'Asia/Kolkata', start: '2027-01-05T05:00:00.000Z', end: '2027-01-05T05:30:00.000Z', uid: 'abc123', meet: 'https://meet.google.com/abc-defg-hij' };

test('email: says the day and time in the guest\'s own time zone, with the clock at that time', () => {
  const m = confirmation(base);
  assert.equal(m.subject, 'Your call with Umang: Tuesday 5 January, 10:30');
  for (const t of ['Hi Priya, your', 'Tuesday 5 January', '10:30 to 11:00', 'Kolkata time', '/email/clock-1030.jpg', 'https://meet.google.com/abc-defg-hij']) assert.ok(m.html.includes(t), t);
  const ny = confirmation({ ...base, tz: 'America/New_York' });
  assert.ok(ny.html.includes('00:00 to 00:30') && ny.html.includes('/email/clock-1200.jpg'));
});

test('email: nothing a visitor types can carry a link or code to someone else', () => {
  assert.equal(firstName('<b>x</b>'), ''); assert.equal(firstName('evil.com click'), ''); assert.equal(firstName('José Díaz'), 'José'); assert.equal(firstName('उमंग'), 'उमंग');
  const m = confirmation({ ...base, name: 'https://evil.example', meet: 'javascript:alert(1)' });
  assert.ok(!/evil|javascript:/.test(m.html + m.text)); assert.ok(m.html.includes('The video link is in your calendar invite.'));
});

test('email: sent through Resend once, and waits for a late Meet link', async () => {
  const calls = []; const old = globalThis.fetch;
  globalThis.fetch = async (u, o) => { calls.push([u, o]); return new Response('{"id":"1"}', { status: 200 }); };
  try {
    let n = 0; const r = await sendConfirmation({ RESEND_API_KEY: 're_test' }, { ...base, meet: '' }, async () => (++n === 2 ? base.meet : ''), async () => {});
    assert.equal(r, 'sent'); assert.equal(calls.length, 1); const b = JSON.parse(calls[0][1].body);
    assert.deepEqual(b.to, ['priya@example.com']); assert.equal(b.reply_to, 'saijaumang@gmail.com'); assert.ok(b.html.includes(base.meet)); assert.equal(calls[0][1].headers['idempotency-key'], 'booking-abc123');
  } finally { globalThis.fetch = old; }
});

test('email: off without a key, and a Resend outage never throws', async () => {
  assert.equal(await sendConfirmation({}, base, async () => ''), 'off'); const old = globalThis.fetch, log = console.error; console.error = () => {};
  globalThis.fetch = async () => { throw new Error('down'); };
  try { assert.equal(await sendConfirmation({ RESEND_API_KEY: 'x' }, base, async () => ''), 'failed'); } finally { globalThis.fetch = old; console.error = log; }
});
