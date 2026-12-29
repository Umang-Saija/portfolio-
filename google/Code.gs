/**
 * Booking for umangsaija.in, running in Umang's own Google account. Free, and nothing else is needed.
 *
 * The website asks this script four things: when is he busy, book this time, move that call, cancel that call.
 * It writes the call into his Google Calendar with a Meet link, and sends the guest one email from his Gmail.
 * Only a request that carries the secret key (made by setup) is answered.
 *
 * To start: add the "Google Calendar API" service, run setup once, then Deploy > New deployment > Web app
 * (Execute as: Me. Who has access: Anyone). The steps are in BOOKING.md.
 */
const SITE = 'umangsaija.in';
const ZONE = 'Asia/Kolkata';
const DAILY = 40; // bookings and changes a day, so a bot can never use up the Gmail limit of 100 emails

/** Run this once by hand. It checks the calendar, Meet and email, then shows the key for the website. */
function setup() {
  const store = PropertiesService.getScriptProperties();
  if (!store.getProperty('KEY')) store.setProperty('KEY', (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''));
  const start = new Date(Date.now() + 300 * 864e5), end = new Date(start.getTime() + 18e5), id = Utilities.getUuid().replace(/-/g, '');
  busyIn(start, end);
  let ev = Calendar.Events.insert(eventOf({ id, start: start.toISOString(), end: end.toISOString(), summary: 'Booking check (deletes itself)', description: '', name: '', email: '', tz: ZONE }), 'primary', { conferenceDataVersion: 1, sendUpdates: 'none' });
  const meet = meetOf(ev);
  Calendar.Events.remove('primary', id, { sendUpdates: 'none' });
  if (!meet) throw new Error('The calendar works, but Google did not make a Meet link. Please send this message to Claude.');
  MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: 'Your booking script works', name: 'Umang Saija', body: 'Calendar: works. Meet links: work. Email: works.\n\nNext: Deploy > New deployment > Web app.' });
  console.log('Everything works. Copy this key into Cloudflare as GOOGLE_SCRIPT_KEY, and keep it private:\n\n' + store.getProperty('KEY') + '\n');
}

function doGet() { return reply({ ok: true }); }

function doPost(e) {
  let b;
  try { b = JSON.parse(e.postData.contents); } catch (x) { return reply({ error: 'bad_json' }); }
  const key = PropertiesService.getScriptProperties().getProperty('KEY');
  if (!key || b.key !== key) return reply({ error: 'forbidden' });
  try {
    if (b.op === 'busy') return reply({ busy: busyIn(new Date(b.from), new Date(b.to)) });
    if (b.op === 'get') return reply(get(b));
    // One change at a time, so two people can never get the same half hour
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(20000)) return reply({ error: 'server' });
    try {
      if (b.op === 'book') return reply(book(b));
      if (b.op === 'move') return reply(move(b));
      if (b.op === 'cancel') return reply(cancel(b));
    } finally { lock.releaseLock(); }
    return reply({ error: 'bad_op' });
  } catch (err) { console.error(err); return reply({ error: 'server' }); }
}

const reply = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

/** Busy times in every calendar that is his and switched on in Google Calendar. */
function busyIn(from, to) {
  const ids = (Calendar.CalendarList.list({ minAccessRole: 'owner' }).items || []).filter((c) => c.primary || c.selected).map((c) => c.id);
  const r = Calendar.Freebusy.query({ timeMin: from.toISOString(), timeMax: to.toISOString(), items: (ids.length ? ids : ['primary']).map((id) => ({ id })) });
  const all = Object.values(r.calendars);
  if (all.every((c) => c.errors)) throw new Error('No calendar could be read');
  return all.reduce((a, c) => a.concat((c.busy || []).map((x) => [new Date(x.start).toISOString(), new Date(x.end).toISOString()])), []);
}

const eventOf = (b) => ({
  id: b.id, summary: b.summary, description: b.description,
  start: { dateTime: b.start, timeZone: ZONE }, end: { dateTime: b.end, timeZone: ZONE },
  attendees: b.email ? [{ email: b.email, displayName: b.name }] : [],
  guestsCanInviteOthers: false,
  conferenceData: { createRequest: { requestId: b.id, conferenceSolutionKey: { type: 'hangoutsMeet' } } },
  extendedProperties: { private: { site: SITE, guest: b.email.toLowerCase(), name: b.name, tz: b.tz } },
});

/** The Meet link; Google sometimes needs a moment to make it. */
function meetOf(ev) {
  for (let i = 0; i < 5; i++) {
    if (ev.hangoutLink) return ev.hangoutLink;
    Utilities.sleep(700);
    ev = Calendar.Events.get('primary', ev.id);
  }
  return ev.hangoutLink || '';
}

/** One of the site's own calls, or null. Never any other event in his calendar. */
function find(id) {
  if (!/^[0-9a-f]{32}$/.test(id || '')) return null;
  let ev;
  try { ev = Calendar.Events.get('primary', id); } catch (x) { if (/not found|404/i.test(String(x))) return null; throw x; }
  const p = ev && ev.extendedProperties && ev.extendedProperties.private;
  return p && p.site === SITE ? ev : null;
}

function get(b) {
  const ev = find(b.id);
  if (!ev) return { error: 'not_found' };
  const p = ev.extendedProperties.private;
  return { ok: true, cancelled: ev.status === 'cancelled', start: ev.start && ev.start.dateTime, end: ev.end && ev.end.dateTime, name: p.name, email: p.guest, tz: p.tz, meet: ev.hangoutLink || '' };
}

function overDay() {
  const store = PropertiesService.getScriptProperties(), today = Utilities.formatDate(new Date(), ZONE, 'yyyy-MM-dd');
  const [d, n] = (store.getProperty('COUNT') || '').split('|'), k = d === today ? Number(n) + 1 : 1;
  if (k > DAILY) return true;
  store.setProperty('COUNT', today + '|' + k);
  return false;
}

function book(b) {
  if (busyIn(new Date(b.start), new Date(b.end)).length) return { error: 'taken' };
  const mine = Calendar.Events.list('primary', { privateExtendedProperty: 'guest=' + b.email.toLowerCase(), timeMin: new Date().toISOString(), singleEvents: true, maxResults: 5 }).items || [];
  if (mine.length >= 2) return { error: 'too_many' };
  if (overDay()) return { error: 'full' };
  const ev = Calendar.Events.insert(eventOf(b), 'primary', { conferenceDataVersion: 1, sendUpdates: 'none' });
  const meet = meetOf(ev) || b.change;
  if (!send(b.guest, b.email, meet, ev)) Calendar.Events.patch({ location: 'Google Meet' }, 'primary', b.id, { sendUpdates: 'all' }); // Google's own invitation instead
  send(b.host, Session.getEffectiveUser().getEmail(), meet, ev, b.email);
  return { ok: true };
}

function move(b) {
  const ev = find(b.id);
  if (!ev || ev.status === 'cancelled') return { error: 'not_found' };
  if (busyIn(new Date(b.start), new Date(b.end)).length) return { error: 'taken' };
  if (overDay()) return { error: 'full' };
  const when = { start: { dateTime: b.start, timeZone: ZONE }, end: { dateTime: b.end, timeZone: ZONE } }, now = Calendar.Events.patch(when, 'primary', b.id, { sendUpdates: 'none' });
  const guest = ev.extendedProperties.private.guest, meet = now.hangoutLink || b.change;
  if (!send(b.guest, guest, meet, now)) Calendar.Events.patch({ location: 'Google Meet' }, 'primary', b.id, { sendUpdates: 'all' });
  send(b.host, Session.getEffectiveUser().getEmail(), meet, now, guest);
  return { ok: true };
}

function cancel(b) {
  const ev = find(b.id);
  if (!ev) return { error: 'not_found' };
  if (ev.status === 'cancelled') return { ok: true };
  if (overDay()) return { error: 'full' };
  const guest = ev.extendedProperties.private.guest, sent = send(b.guest, guest, '', { iCalUID: ev.iCalUID, sequence: (ev.sequence || 0) + 1 });
  Calendar.Events.remove('primary', b.id, { sendUpdates: sent ? 'none' : 'all' });
  send(b.host, Session.getEffectiveUser().getEmail(), '', ev, guest);
  return { ok: true };
}

/** Sends one email. The website writes it; {{MEET}}, {{UID}} and {{SEQ}} are the only parts filled in here. */
function send(m, to, meet, ev, replyTo) {
  if (!m) return true;
  try {
    const fill = (s) => String(s || '').split('{{MEET}}').join(meet).split('{{UID}}').join(ev.iCalUID).split('{{SEQ}}').join(String(ev.sequence || 0));
    const mail = { to, subject: m.subject, body: fill(m.text), htmlBody: fill(m.html), name: 'Umang Saija' };
    if (replyTo) mail.replyTo = replyTo;
    if (m.ics) mail.attachments = [Utilities.newBlob(fill(m.ics).split('\r\n').map(fold).join('\r\n'), 'text/calendar; charset=UTF-8; method=' + m.method, 'invite.ics')];
    MailApp.sendEmail(mail);
    return true;
  } catch (err) { console.error(err); return false; }
}

/** Calendar lines may be 75 bytes at most; longer ones continue on the next line after a space. */
function fold(line) {
  const out = []; let cur = '', n = 0;
  for (const c of line) {
    const size = encodeURIComponent(c).replace(/%../g, 'x').length;
    if (n + size > 74) { out.push(cur); cur = ' '; n = 1; }
    cur += c; n += size;
  }
  return out.concat(cur).join('\r\n');
}
