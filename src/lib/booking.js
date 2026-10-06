/**
 * Booking data layer for the "Book a call" sheet.
 *
 * VITE_BOOKING picks where open times come from:
 *   calendly            the sheet embeds Calendly's own page
 *   mock                made-up weekday times, for design previews only. Nothing is booked, nothing is sent.
 *   api                 a real backend on this site's own origin:
 *                         GET  /api/slots?from=<ISO>&to=<ISO>   ->  { slots: ["2026-10-08T04:30:00.000Z", ...] }   (UTC, 30-minute starts)
 *                         POST /api/book  { start, name, email, notes, tz }  ->  { ok: true }
 *                                         409 { error: "taken" } when the time was just booked by someone else
 */
// The address can pick the sheet: ?booking=api for the poster, ?booking=calendly for Calendly (a quick way back if the
// booking service ever has a bad day). Made-up times (mock) can only come from a build, never from the address.
const asked = () => { try { return new URLSearchParams(window.location.search).get('booking'); } catch { return null; } };
export const bookingMode = ['api', 'calendly'].includes(asked()) ? asked() : import.meta.env.VITE_BOOKING || 'calendly';

const IST_MS = 5.5 * 3600 * 1000; // India has no daylight saving, so a fixed offset is exact

/** Weekdays 10:00 to 17:30 India time, a few slots "taken", nothing sooner than 3 hours from now. */
function mockSlots(fromMs, toMs) {
  const out = [];
  const earliest = Date.now() + 3 * 3600 * 1000;
  for (let t = fromMs; t <= toMs; t += 86400000) {
    const d = new Date(t + IST_MS); // fields below are India wall-clock
    const dow = d.getUTCDay();
    if (dow === 0 || dow === 6) continue;
    const y = d.getUTCFullYear(); const mo = d.getUTCMonth(); const day = d.getUTCDate();
    if (day % 9 === 4) continue; // a few fully booked days
    for (let h = 10; h < 18; h += 1) {
      for (const m of [0, 30]) {
        if ((day * 7 + h * 3 + (m ? 1 : 0)) % 5 === 0) continue;
        const ms = Date.UTC(y, mo, day, h, m) - IST_MS;
        if (ms >= earliest && ms >= fromMs && ms <= toMs) out.push(new Date(ms).toISOString());
      }
    }
  }
  return out;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Open 30-minute start times (ISO, UTC) between two instants. */
export async function getSlots(fromISO, toISO) {
  const from = Date.parse(fromISO); const to = Date.parse(toISO);
  if (bookingMode === 'mock') { await wait(350); return mockSlots(from, to); }
  const res = await fetch(`/api/slots?${new URLSearchParams({ from: fromISO, to: toISO })}`, { headers: { accept: 'application/json' } });
  if (!res.ok) throw new Error(`slots ${res.status}`);
  return (await res.json()).slots || [];
}

/** Book one slot. Throws an Error with code "taken" when someone else got it first. */
export async function createBooking(details) {
  if (bookingMode === 'mock') { await wait(900); return { ok: true }; }
  const res = await fetch('/api/book', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(details) });
  if (res.status === 409) { const e = new Error('taken'); e.code = 'taken'; throw e; }
  if (res.status === 429) { const e = new Error('slow'); e.code = 'slow'; throw e; }
  if (!res.ok) throw new Error(`book ${res.status}`);
  return res.json();
}
