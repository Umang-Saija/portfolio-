// Book a call, and change or cancel one. On his own site both read and write real times through /api. Anywhere else
// they show sample times and say so: nothing is sent.
import { found } from './look.js';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, IST = 5.5 * 36e5, HALF = 18e5, MAIL = 'saijaumang@gmail.com', own = /(^|\.)umangsaija\.in$/.test(location.hostname);
const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata', fmt = (o) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...o });
const key = (d) => fmt({ year: 'numeric', month: '2-digit', day: '2-digit' }).format(d), clk = (d) => fmt({ hour: '2-digit', minute: '2-digit' }).format(d), long = (d) => fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(d);
const zone = 'Times shown in your time zone, ' + tz.replace(/_/g, ' ').replace('Calcutta', 'Kolkata') + '.';
const sample = () => { const o = [], a = Date.now() + 3 * 36e5; for (let i = 0; i < 21; i++) { const d = new Date(Date.now() + i * 864e5 + IST), w = d.getUTCDay(); if (w === 0 || w === 6) continue; for (let m = 540; m <= 990; m += 30) { const t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 0, m) - IST; if (t > a) o.push(new Date(t)); } } return o; };
/** Real open times, or null when this address has no booking behind it. */
const load = async () => { const r = await fetch(`/api/slots?${new URLSearchParams({ from: new Date().toISOString(), to: new Date(Date.now() + 28 * 864e5).toISOString() })}`, { headers: { accept: 'application/json' } }); if (!r.ok || !/json/.test(r.headers.get('content-type') || '')) return null; const j = await r.json(); return Array.isArray(j.slots) ? j.slots.sort().map((s) => new Date(s)) : null; };
const post = (url, body) => fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
const turn = (scene, d, day) => { const S = scene(); if (!S) return; const h = d && clk(d).split(':'); S.set(d ? +h[0] * 60 + +h[1] : null, day ? fmt({ weekday: 'short', day: 'numeric' }).format(day) : ''); };

/** The days and times to pick from. `pick(day, time)` runs on every choice. */
const picker = (days, times, pick) => {
  let by = new Map(), day = '', slot = null;
  const tell = () => pick(day ? by.get(day)[0] : null, slot);
  const pickDay = (k) => { day = k; slot = null; [...days.children].forEach((c) => c.dataset.k && c.setAttribute('aria-pressed', c.dataset.k === k)); times.innerHTML = ''; by.get(k).forEach((d, i) => { const b = el('button', clk(d)); b.type = 'button'; b.style.setProperty('--i', i); b.setAttribute('aria-pressed', false); b.onclick = () => { slot = d; [...times.children].forEach((c) => c.setAttribute('aria-pressed', c === b)); tell(); }; times.append(b); }); tell(); };
  const set = (slots, keep) => {
    by = new Map(); slots.forEach((d) => { const k = key(d); if (!by.has(k)) by.set(k, []); by.get(k).push(d); }); days.innerHTML = times.innerHTML = '';
    for (const [k, v] of by) { const b = el('button'); b.type = 'button'; b.dataset.k = k; b.innerHTML = `<span>${fmt({ weekday: 'short' }).format(v[0])}</span><b class="d">${fmt({ day: 'numeric' }).format(v[0])}</b><span>${fmt({ month: 'short' }).format(v[0])}</span>`; b.onclick = () => pickDay(k); days.append(b); }
    const mo = el('button', null, 'bmo'); mo.type = 'button'; mo.setAttribute('aria-label', 'Later days'); mo.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="4"/></svg>'; mo.onclick = () => { const end = days.scrollLeft + days.clientWidth > days.scrollWidth - 8; days.scrollTo({ left: end ? 0 : days.scrollLeft + days.clientWidth * .7, behavior: 'smooth' }); }; if (by.size) days.append(mo); days.onscroll = () => mo.classList.toggle('bk0', days.scrollLeft + days.clientWidth > days.scrollWidth - 8);
    const k = by.has(keep) ? keep : by.keys().next().value; if (k) pickDay(k); else { day = ''; slot = null; tell(); } return by.size > 0;
  };
  return { set, get slot() { return slot; }, get day() { return day; } };
};
const say2 = (box, bits) => { box.innerHTML = ''; bits.forEach((b) => { if (typeof b === 'string') return box.append(b); const e = el('b', b[0]); if (b[1]) e.className = 'ok'; box.append(e); }); };

export const booking = (o) => o.root.querySelector('.bk.chg') ? changing(o) : o.root.querySelector('.bk') ? booker(o) : null;

const booker = ({ root, on, scene, fit }) => {
  const f = root.querySelector('.bk'), q = (s) => f.querySelector(s), msg = q('.bm0'), nm = q('[name=name]'), em = q('[name=email]'), nt = q('[name=notes]'), trap = q('[name=website]'), go = q('.bgo'); let slots = [], real = false, dead = false;
  const P = picker(q('.bd'), q('.bt0'), (day, d) => { msg.textContent = ''; say2(q('.bs0'), ['Let’s talk on ', [day ? long(day) : 'a day you pick', day], ' at ', [d ? clk(d) : 'a time you pick', d], '.']); turn(scene, d, day); });
  const show = (keep) => { if (!P.set(slots, keep)) msg.textContent = `No open times right now. Please email ${MAIL}.`; q('.bn0').textContent = real ? '' : 'Design preview with sample times. Nothing is sent.'; q('.bz').textContent = zone; go.textContent = 'Book it'; fit?.(); };
  const down = () => { msg.textContent = `Open times did not load. Please try again, or email ${MAIL}.`; };
  if (nt && !nt.value) { const who = (new URLSearchParams(location.search).get('for') || '').slice(0, 40).trim(); nt.value = found() || (who ? `I watched the film you made for ${who}.` : ''); }
  if (own) go.disabled = true; else { slots = sample(); show(); }
  load().then((s) => { if (dead) return; if (!s) { if (own) down(); return; } real = true; slots = s; show(); go.disabled = false; }).catch(() => { if (own && !dead) down(); });
  on(f, 'input', () => { msg.textContent = ''; });
  on(f, 'submit', async (e) => {
    e.preventDefault(); e.stopPropagation(); if (trap.value || go.disabled) return; const d = P.slot, to = em.value.trim();
    const miss = !d ? [q('.bt0').firstElementChild, 'Pick a time first.'] : !nm.value.trim() ? [nm, 'Tell me your name.'] : !EMAIL.test(to) ? [em, 'I need a valid email to send the video link.'] : null; if (miss) { msg.textContent = miss[1]; miss[0]?.focus(); return; }
    if (!real) { f.classList.add('done'); q('.bdn').textContent = `${long(d)} at ${clk(d)}. The invite with the video link goes to ${to}.`; if (!q('.bpv')) { const n = el('p', 'This is a design preview, so nothing was sent. ', 'bpv'), r = el('button', 'Go back'); r.type = 'button'; r.onclick = () => { f.classList.remove('done'); fit?.(); }; n.append(r); q('.bok').append(n); } return; }
    go.disabled = true; go.textContent = 'Booking…'; msg.textContent = '';
    try {
      const r = await post('/api/book', { start: d.toISOString(), name: nm.value.trim(), email: to, notes: nt.value.trim(), tz }), j = await r.json().catch(() => ({}));
      if (r.ok) { f.classList.add('done'); q('.bdn').textContent = `${long(d)} at ${clk(d)}. The invite with the video link is on its way to ${to}.`; return; }
      if (j.error === 'taken') { slots = slots.filter((s) => +s !== +d); show(P.day); msg.textContent = 'That time was just taken. Please pick another.'; }
      else msg.textContent = j.error === 'too_many' ? 'You already have two calls booked. You can change one from its email.' : r.status === 429 ? `That’s a lot of tries. Please wait a few minutes, or email ${MAIL}.` : j.error === 'bad_email' ? 'That email address does not look right.' : `Could not book that. Try again, or email ${MAIL}.`;
    } catch (x) { msg.textContent = `Could not book that. Try again, or email ${MAIL}.`; }
    go.disabled = false; go.textContent = 'Book it';
  }, true);
  return () => { dead = true; };
};

/** The page behind "Change or cancel the call" in the email. The long id in the link is the only key to the call. */
const changing = ({ root, on, scene, fit }) => {
  const f = root.querySelector('.bk'), q = (s) => f.querySelector(s), h = q('h1'), line = q('.bs0'), z = q('.bz'), pk = q('.cpk'), rw = q('.rw'), msg = q('.bm0'), id = new URLSearchParams(location.search).get('c') || ''; let call = null, real = false, slots = null, dead = false, busy = false, move = null;
  const btn = (label, run, cls) => { const b = el('button', label, cls); b.type = 'button'; b.onclick = () => { if (!busy) run(b); }; return b; }, link = (label, href, cls) => { const a = el('a', label, cls); a.href = href; return a; };
  const view = (title, bits, note, acts, picks = false) => { h.textContent = title; say2(line, bits); z.textContent = note || ''; pk.hidden = !picks; msg.textContent = ''; rw.replaceChildren(...acts); fit?.(); if (h.getBoundingClientRect().top < 90) scrollTo({ top: Math.max(0, scrollY + h.getBoundingClientRect().top - 120), behavior: 'smooth' }); };
  const S = () => new Date(call.start), E = () => new Date(call.end || +S() + HALF), at = () => [[long(S()), 1], ', ', [`${clk(S())} to ${clk(E())}`, 1], '.'], again = (t) => link(t, own ? '/book/' : root.querySelector('a[href*="ook"]')?.getAttribute('href') || '/book/', 'bt big');
  const demo = () => real ? '' : ' Design preview with a sample call. Nothing is sent.';
  const fail = (r, j) => { msg.textContent = r?.status === 429 ? 'That’s a lot of tries. Please wait a few minutes.' : j?.error === 'past' ? 'This call has already happened.' : `That did not work. Try again, or email ${MAIL}.`; };
  const send = async (b, body, wait, ok) => { if (!real) return ok(); const t = b.textContent; busy = true; b.disabled = true; b.textContent = wait; msg.textContent = ''; let r, j; try { r = await post('/api/call', { id, ...body }); j = await r.json().catch(() => ({})); } catch (x) { r = null; } busy = false; if (dead) return; b.disabled = false; b.textContent = t; if (r?.ok) ok(); else if (j?.error === 'taken') { slots = slots.filter((s) => s.toISOString() !== body.start); P.set(slots, P.day); msg.textContent = 'That time was just taken. Please pick another.'; } else fail(r, j); };
  const home = () => { move = null; turn(scene, S(), S()); view('Your call', at(), zone.replace('Times shown', 'Shown') + demo(), [...(call.meet ? [Object.assign(link('Join the video call', call.meet, 'bt big'), { target: '_blank', rel: 'noopener' })] : []), btn('Move it', toMove, 'bsc'), btn('Cancel it', toCancel, 'bsc')]); };
  const P = picker(q('.bd'), q('.bt0'), (day, d) => { if (!move) return; msg.textContent = ''; say2(line, ['Move it to ', [day ? long(day) : 'a day you pick', day], ' at ', [d ? clk(d) : 'a time you pick', d], '.']); turn(scene, d, day); });
  const toMove = async (b) => {
    if (!slots) { busy = true; b.disabled = true; try { slots = real ? await load() : sample(); } catch (x) { slots = null; } busy = false; b.disabled = false; if (dead) return; if (!slots) return fail(); }
    move = btn('Move the call', (m) => { const d = P.slot; if (!d) { msg.textContent = 'Pick a time first.'; q('.bt0').firstElementChild?.focus(); return; } send(m, { op: 'move', start: d.toISOString() }, 'Moving…', () => { slots = null; call = { ...call, start: d.toISOString(), end: new Date(+d + HALF).toISOString() }; move = null; turn(scene, d, d); view('Moved. See you then.', at(), (real ? 'The new invite is on its way to your email.' : '') + demo(), [btn('Done', home, 'bt big')]); }); }, 'bt big');
    view('Move your call', [], `Now it is ${long(S())} at ${clk(S())}. ${zone}`, [move, btn('Keep the old time', home, 'bsc')], true); if (!P.set(slots.filter((s) => +s !== +S()))) msg.textContent = `No other open times right now. Please email ${MAIL}.`; fit?.();
  };
  const toCancel = () => view('Cancel this call?', at(), '', [btn('Yes, cancel it', (b) => send(b, { op: 'cancel' }, 'Cancelling…', gone), 'bt big'), btn('Keep it', home, 'bsc')]);
  const gone = () => { turn(scene, null, null); view('Cancelled. All good.', ['The call is off.'], (real ? 'Changed your mind? The calendar is still open.' : '') + demo(), [again('Pick another time')]); };
  const lost = () => { turn(scene, null, null); view('I can’t find this call', ['The link may be cut short.'], `Try the button in the email again, or write to ${MAIL}.`, [again('Book a call')]); };
  on(f, 'submit', (e) => { e.preventDefault(); e.stopPropagation(); }, true);
  if (!own && !id) { const s = sample(), d = s[Math.min(20, s.length - 1)]; call = { start: d.toISOString(), end: new Date(+d + HALF).toISOString(), meet: 'https://meet.google.com/' }; home(); }
  else if (!id) lost(); else {
    view('Your call', ['Looking it up…'], '', []); (async () => { let r, j; try { r = await post('/api/call', { op: 'get', id }); j = await r.json(); } catch (x) { r = null; } if (dead) return; real = true; if (r?.status === 404) return lost(); if (!r?.ok) { view('Your call', ['It did not load.'], `Please try again, or email ${MAIL}.`, [btn('Try again', () => location.reload(), 'bt big')]); return; } call = j; if (j.cancelled) { gone(); h.textContent = 'This call is cancelled'; } else if (j.past) { turn(scene, S(), S()); view('This call is over', at(), 'Want another one?', [again('Book a call')]); } else home(); })();
  }
  return () => { dead = true; };
};
