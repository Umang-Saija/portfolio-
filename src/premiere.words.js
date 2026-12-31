// The words the film and its maker share: Umang's projects as trailers, and a note cut into subtitles.
export const WORK = {
  wine: { t: 'Wholesale wine, ordered online', d: 'Every buyer has a negotiated price. I tested that each one sees their own, all the way to the ERP.', u: '/work/wholesale-wine/', f: .5, s: 'Wholesale orders and prices' },
  data: { t: 'Many records, one person', d: 'Data flows in from every source, then decides who hears from the brand. I led the testing.', u: '/work/customer-data/', f: .36, s: 'Customer data' },
  shopify: { t: 'A global store, rebuilt', d: 'A Shopify rebuild, tested in five layers, from the first smoke pass to a thumb on a phone.', u: '/work/shopify-rebuild/', f: .645, s: 'Shopify store' },
  countries: { t: 'One brand, many countries', d: 'International stores for one brand, tested by country, browser and screen.', u: '/work/many-countries/', f: .385, s: 'Many countries' },
  travel: { t: 'Tickets that really exist', d: 'Availability, booking and confirmation, tested against the supplier’s own answer.', u: '/work/travel-booking/', f: .65, s: 'Bookings' },
};
/** The note becomes subtitles: a sentence at a time, never more than two short lines. */
export const subtitles = (t) => { const out = []; for (const line of String(t || '').split(/\n+/)) { for (const s of line.trim().match(/[^.!?।]+[.!?।]*["”’)]*\s*/g) || []) { let q = s.trim(); if (!q) continue; while (q.length > 96) { let i = q.lastIndexOf(', ', 92) + 1; if (i < 30) i = q.lastIndexOf(' ', 92); if (i < 10) i = 92; out.push(q.slice(0, i).trim()); q = q.slice(i).trim(); } out.push(q); } } const res = []; for (const s of out) { const l = res[res.length - 1]; if (l && l.length + s.length < 62 && l.length < 26) res[res.length - 1] = `${l} ${s}`; else res.push(s); } return res.slice(0, 9); };
