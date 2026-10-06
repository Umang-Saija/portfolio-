import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { getSlots, createBooking, bookingMode } from '../lib/booking';
import { profile } from '../data/content';
import { asset } from '../lib/asset';
import { pointerParallax } from '../lib/fx';
import { visitorTz, dayKey, dayLabel, tzLong, minutesOfDay, clockText, nextDays, partOfDay } from '../lib/time';
import { Close, Tick, ArrowUpRight } from './Icons';
import DayRuler from './DayRuler';

const HORIZON = 61; // days offered
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The booking is one sentence. Plain strings are words, { p } is punctuation, { slot } is something to fill in.
const SENTENCE = [
  'Hi', 'Umang!', 'I’m', { slot: 'name', p: '.' },
  'Let’s', 'talk', 'on', { slot: 'day' }, 'at', { slot: 'time', p: '.' },
  'Send', 'the', 'video', 'link', 'to', { slot: 'email', p: '.' },
];
const TILT = { name: '-1.6deg', day: '1.3deg', time: '-1.1deg', email: '1.5deg' };

// Real certifications from the résumé, stuck around the portrait
const STICKERS = [
  { n: 'istqb-ctfl', w: 170, r: -9, x: '2%', y: '5%', d: '0s', m: { w: 104, x: '3%', y: '172px' } },
  { n: 'agentforce-legend', w: 120, r: 11, x: '66%', y: '1%', d: '-1.6s', m: { w: 60, x: '53%', y: '14px' } },
  { n: 'data-cloud-consultant', w: 112, r: -7, x: '80%', y: '40%', d: '-3.1s', m: { w: 70, x: '76%', y: '236px' } },
  { n: 'salesforce-ai-associate', w: 100, r: 9, x: '-4%', y: '58%', d: '-4.4s', m: { w: 62, x: '40%', y: '262px' } },
];

const W = ({ i, children }) => <span className="w" style={{ '--i': i }}><span>{children}</span></span>;

/** One-sentence booking: fill the blanks, pick from a tray, press the big button. */
export default function Poster({ open, onClose }) {
  const tz = useMemo(visitorTz, []);
  const days = useMemo(() => nextDays(HORIZON, tz), [tz]);
  const [slots, setSlots] = useState([]);
  const [state, setState] = useState('loading'); // loading | ready | error
  const [load, setLoad] = useState(0);
  const [day, setDay] = useState('');
  const [slot, setSlot] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [noteOpen, setNoteOpen] = useState(false);
  const [active, setActive] = useState(''); // '' | day | time
  const [step, setStep] = useState('fill'); // fill | busy | done
  const [bad, setBad] = useState('');
  const [hint, setHint] = useState('');
  const rootEl = useRef(null); const artEl = useRef(null); const trayEl = useRef(null);
  const nameEl = useRef(null); const emailEl = useRef(null); const goEl = useRef(null); const trapEl = useRef(null);

  useEffect(() => {
    let live = true;
    const [y, m, d] = days[0].split('-').map(Number);
    const from = new Date(Date.UTC(y, m - 1, d) - 86400000).toISOString();
    const to = new Date(Date.UTC(y, m - 1, d + HORIZON + 1)).toISOString();
    setState('loading');
    getSlots(from, to).then((list) => { if (live) { setSlots([...list].sort()); setState('ready'); } }).catch(() => live && setState('error'));
    return () => { live = false; };
  }, [days, load]);

  const byDay = useMemo(() => {
    const map = new Map();
    slots.forEach((iso) => { const k = dayKey(new Date(iso), tz); if (!map.has(k)) map.set(k, []); map.get(k).push(iso); });
    return map;
  }, [slots, tz]);
  const counts = useMemo(() => new Map([...byDay].map(([k, v]) => [k, v.length])), [byDay]);
  const times = byDay.get(day) || [];
  const groups = useMemo(() => {
    const out = [];
    times.forEach((iso) => { const g = partOfDay(minutesOfDay(iso, tz)); const last = out[out.length - 1]; if (last && last.g === g) last.list.push(iso); else out.push({ g, list: [iso] }); });
    return out;
  }, [times, tz]);

  // The tray pushes the page up by its own height, so nothing the visitor needs is ever hidden behind it
  useEffect(() => {
    const root = rootEl.current; const tray = trayEl.current;
    if (!root || !tray) return undefined;
    const set = () => root.style.setProperty('--tray', active ? `${tray.offsetHeight}px` : '0px');
    set();
    if (!active || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(set); ro.observe(tray);
    return () => ro.disconnect();
  }, [active, day, state]);

  useEffect(() => (open ? pointerParallax(rootEl.current, artEl.current, 12) : undefined), [open]);

  // On a phone the tray covers the lower half, so bring the blank being filled up above it
  useEffect(() => {
    if (!active || !window.matchMedia('(max-width: 860px)').matches) return;
    const t = window.setTimeout(() => {
      const body = rootEl.current?.querySelector('.poster__body'); const el = rootEl.current?.querySelector('.slot[data-active]');
      if (body && el) body.scrollBy({ top: el.getBoundingClientRect().top - body.getBoundingClientRect().top - 110, behavior: 'smooth' });
    }, 80);
    return () => window.clearTimeout(t);
  }, [active]);

  const firstName = name.trim().split(/\s+/)[0] || '';
  const say = step === 'done' ? 'See you then!'
    : slot && !EMAIL.test(email.trim()) ? 'Locked in. Where do I send the link?'
    : day && !slot ? 'Good day for it.'
    : firstName.length > 1 && !day ? `Nice to meet you, ${firstName}.`
    : 'Pick a time. I’ll bring the questions.';

  // A fill-in wider than the sentence (a long name or email) shrinks to fit instead of pushing the page sideways
  const fitAll = useCallback(() => {
    const box = rootEl.current?.querySelector('.poster__s'); if (!box) return;
    const have = box.clientWidth - 6;
    box.querySelectorAll('.slot').forEach((el) => {
      el.style.setProperty('--fit', '1');
      // the chip itself is capped at the line width, so measure the text inside it
      const m = el.querySelector('.slot__m');
      const natural = m ? m.scrollWidth + (el.offsetWidth - m.offsetWidth) : Math.max(el.scrollWidth, el.offsetWidth);
      const group = el.closest('.nb'); // the fill-in plus the full stop that must stay on its line
      const room = have - (group ? group.offsetWidth - el.offsetWidth : 0);
      if (natural > room) el.style.setProperty('--fit', Math.max(0.3, room / natural).toFixed(3));
    });
  }, []);
  useLayoutEffect(fitAll, [fitAll, name, email, day, slot, step, state]);
  useEffect(() => { window.addEventListener('resize', fitAll); return () => window.removeEventListener('resize', fitAll); }, [fitAll]);

  const nextBlank = () => {
    window.setTimeout(() => {
      if (!name.trim()) nameEl.current?.focus({ preventScroll: true });
      else if (!EMAIL.test(email.trim())) emailEl.current?.focus({ preventScroll: true });
      else goEl.current?.focus({ preventScroll: true });
    }, 120);
  };
  const open_ = (k) => { setBad(''); setHint(''); setActive((a) => (a === k ? '' : (k === 'time' && !day ? 'day' : k))); };
  const chooseDay = (k) => { setDay(k); setSlot(''); setActive('time'); setBad(''); setHint(''); };
  const chooseTime = (iso) => { setSlot(iso); setActive(''); setBad(''); setHint(''); nextBlank(); };
  const soonest = slots[0];
  const takeSoonest = () => { if (!soonest) return; setDay(dayKey(new Date(soonest), tz)); setSlot(soonest); setActive(''); setBad(''); setHint(''); nextBlank(); };

  const when = slot ? `${dayLabel(dayKey(new Date(slot), tz), { weekday: 'long', day: 'numeric', month: 'long' })}, ${clockText(slot, tz)}` : '';

  const go = async () => {
    if (step === 'busy' || trapEl.current?.value) return; // the hidden "website" field is a trap for bots
    const miss = !name.trim() ? ['name', 'Tell me your name first.'] : !day ? ['day', 'Pick a day.'] : !slot ? ['time', 'Pick a time.'] : !EMAIL.test(email.trim()) ? ['email', 'I need a valid email to send the video link.'] : null;
    if (miss) {
      setBad(miss[0]); setHint(miss[1]);
      if (miss[0] === 'name') nameEl.current?.focus(); else if (miss[0] === 'email') emailEl.current?.focus(); else setActive(miss[0]);
      return;
    }
    setBad(''); setHint(''); setStep('busy');
    try {
      await createBooking({ start: slot, name: name.trim(), email: email.trim(), notes: note.trim(), tz });
      setStep('done'); setActive('');
      rootEl.current?.querySelector('.poster__body')?.scrollTo({ top: 0 });
    } catch (x) {
      setStep('fill');
      if (x.code === 'taken') { setHint('That time was just taken. Please pick another.'); setSlot(''); setLoad((n) => n + 1); setActive('time'); } else if (x.code === 'slow') setHint(`That’s a lot of tries. Please wait a few minutes, or email ${profile.email}.`); else setHint(`Could not book that. Try again, or email ${profile.email}.`);
    }
  };

  const slotBtn = (kind, text, ph) => (
    <button type="button" className="slot" style={{ '--tilt': TILT[kind] }} data-filled={text ? '' : undefined} data-active={active === kind || undefined} data-bad={bad === kind || undefined}
      aria-expanded={active === kind} aria-controls="poster-tray" onClick={() => open_(kind)} disabled={state !== 'ready'}>
      {text || ph}
    </button>
  );
  const field = (kind, value, set, ph, ref, extra = {}) => (
    <span className="slot slot--in" data-kind={kind} style={{ '--tilt': TILT[kind] }} data-filled={value ? '' : undefined} data-bad={bad === kind || undefined}>
      <span className="slot__m" aria-hidden="true">{value || ph}</span>
      <input ref={ref} value={value} onChange={(e) => { set(kind === 'email' ? e.target.value.replace(/\s/g, '') : e.target.value.replace(/^\s+/, '').replace(/\s{2,}/g, ' ')); setBad(''); setHint(''); }} placeholder={ph} size={1} aria-label={kind === 'name' ? 'Your name' : 'Your email'}
        spellCheck="false" maxLength={kind === 'name' ? 60 : 120} onFocus={() => setActive('')}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (kind === 'name') (day ? nextBlank() : setActive('day')); else go(); } }} {...extra} />
    </span>
  );
  const render = (b, i) => {
    if (typeof b === 'string') return <Fragment key={i}>{' '}<W i={i}>{b}</W></Fragment>;
    const kind = b.slot;
    const el = kind === 'name' ? field('name', name, setName, 'your name', nameEl, { autoComplete: 'name' })
      : kind === 'email' ? field('email', email, setEmail, 'your email', emailEl, { type: 'email', autoComplete: 'email', inputMode: 'email' })
        : kind === 'day' ? slotBtn('day', day && dayLabel(day, { weekday: 'long', day: 'numeric', month: 'short' }), 'pick a day')
          : slotBtn('time', slot && clockText(slot, tz), 'pick a time');
    return <Fragment key={i}>{' '}<span className="nb"><W i={i}>{el}</W>{b.p && <W i={i}>{b.p}</W>}</span></Fragment>;
  };

  return (
    <div className="poster" ref={rootEl} data-step={step} data-tray={active || undefined} onKeyDown={(e) => { if (e.key === 'Escape' && active) { e.preventDefault(); setActive(''); } }}>
      <div className="poster__rays" aria-hidden="true" />

      <div className="poster__body">
      <div className="poster__main">
        <p className="poster__tag">
          <b>{profile.short}</b><span>{profile.role} · {profile.company}</span>
          {bookingMode === 'mock' && <em className="poster__demo">Design preview · sample times</em>}
        </p>

        {step === 'done' ? (
          <div className="poster__done" role="status">
            <h2 id="book-h" className="poster__big">Booked.</h2>
            <div className="poster__ticket">
              <header><b>Test report</b><span>Quality chat with Umang</span></header>
              <dl>
                <div><dt>When</dt><dd>{when}</dd></div>
                <div><dt>Time zone</dt><dd>{tzLong(tz)}</dd></div>
                <div><dt>Length</dt><dd>30 minutes, video</dd></div>
                <div><dt>For</dt><dd>{name.trim()}</dd></div>
              </dl>
              <b className="poster__stamp" aria-hidden="true"><Tick /> PASS</b>
              <div className="poster__burst" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ '--a': `${i * (360 / 28)}deg` }} />)}</div>
            </div>
            <p className="poster__sub">A calendar invite with the video link is on its way to <b>{email.trim()}</b>.</p>
            <button type="button" className="poster__go" onClick={onClose}>Back to the site</button>
          </div>
        ) : (
          <>
            <h2 id="book-h" className="sr-only">Book a 30-minute video call with {profile.short}</h2>
            <p className="poster__s">{SENTENCE.map(render)}</p>

            {state === 'error' && <p className="poster__hint" role="alert">Couldn’t load open times. <a href={profile.calendly} target="_blank" rel="noopener noreferrer">Book on Calendly instead</a>, or email {profile.email}.</p>}
            {state === 'ready' && !slots.length && <p className="poster__hint">No open times right now. Please email {profile.email}.</p>}

            <div className="poster__act">
              <button ref={goEl} type="button" className="poster__go" data-magnet="" onClick={go} disabled={step === 'busy'}>
                {step === 'busy' ? 'Booking…' : <>Book it <ArrowUpRight /></>}
              </button>
              <button type="button" className="poster__link" onClick={() => setNoteOpen((o) => !o)} aria-expanded={noteOpen}>{noteOpen ? '− Hide note' : '+ Add a note (optional)'}</button>
              <p className="poster__hint" role="status" aria-live="polite">{hint}</p>
            </div>
            {noteOpen && (
              <label className="poster__note">
                <span className="sr-only">What would you like to talk about?</span>
                <textarea value={note} maxLength={500} rows={3} placeholder="What would you like to talk about?" onChange={(e) => setNote(e.target.value)} />
              </label>
            )}
            <input ref={trapEl} className="poster__trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <p className="poster__meta">30 min · video call · {tzLong(tz)}</p>
            <p className="poster__priv">I only use your name and email to book this call.</p>
          </>
        )}
      </div>

      <div className="poster__art" ref={artEl} aria-hidden="true">
        {STICKERS.map((s) => <img key={s.n} className="poster__st" data-m={s.m ? '' : undefined} src={asset(`assets/v4/stickers/${s.n}.webp`)} alt="" loading="lazy" decoding="async"
          style={{ '--w': `${s.w}px`, '--r': `${s.r}deg`, '--x': s.x, '--y': s.y, '--d': s.d, ...(s.m ? { '--mw': `${s.m.w}px`, '--mx': s.m.x, '--my': s.m.y } : {}) }} />)}
        <img className="poster__me" src={asset('assets/v4/umang-sticker.webp')} alt="" width="968" height="1237" decoding="async" />
        <p className="poster__say" key={say}>{say}</p>
      </div>
      </div>

      <div id="poster-tray" ref={trayEl} className="tray" data-open={active || undefined} role="group" aria-label={active === 'time' ? 'Pick a time' : 'Pick a day'} {...(active ? {} : { inert: '' })}>
        <header className="tray__head">
          <b>{active === 'time' ? `Pick a time · ${day ? dayLabel(day, { weekday: 'long', day: 'numeric', month: 'long' }) : ''}` : 'Pick a day'}</b>
          {soonest && <button type="button" className="tray__soon" onClick={takeSoonest}>Soonest: {dayLabel(dayKey(new Date(soonest), tz), { weekday: 'short', day: 'numeric', month: 'short' })}, {clockText(soonest, tz)}</button>}
          <button type="button" className="tray__x" onClick={() => setActive('')} aria-label="Close picker"><Close /></button>
        </header>
        {active === 'day' && <DayRuler days={days} counts={counts} value={day} onChange={chooseDay} />}
        {active === 'time' && (
          <div className="times">
            {groups.map(({ g, list }) => (
              <section key={g}>
                <h4>{g}</h4>
                <ul>{list.map((iso) => <li key={iso}><button type="button" aria-pressed={iso === slot} onClick={() => chooseTime(iso)}>{clockText(iso, tz)}</button></li>)}</ul>
              </section>
            ))}
            <button type="button" className="tray__back" onClick={() => setActive('day')}>‹ Change day</button>
          </div>
        )}
      </div>
    </div>
  );
}
