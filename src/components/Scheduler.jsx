import { useEffect, useMemo, useRef, useState } from 'react';
import { getSlots, createBooking, bookingMode } from '../lib/booking';
import { profile } from '../data/content';
import { reducedMotion } from '../lib/gsap';
import { visitorTz, dayKey, dayLabel, tzLong, minutesOfDay, clockText, nextDays } from '../lib/time';
import { Tick, Close } from './Icons';
import Dial from './Dial';
import DayRuler from './DayRuler';

const HORIZON = 61; // days offered
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const HOLD_MS = 850;

/** Press and hold to confirm. Keyboard users press Enter or Space instead; so does reduced motion. */
function HoldToBook({ onDone, valid }) {
  const el = useRef(null); const raf = useRef(0); const t0 = useRef(0); const prog = useRef(0);
  const paint = (v) => { prog.current = v; el.current?.style.setProperty('--p', v); };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const loop = (now) => {
    const v = Math.min(1, (now - t0.current) / HOLD_MS); paint(v);
    if (v >= 1) { raf.current = 0; onDone(); } else raf.current = requestAnimationFrame(loop);
  };
  const start = (e) => {
    if (e.button > 0 || reducedMotion()) return;
    if (!valid()) { paint(0); return; }
    cancelAnimationFrame(raf.current);
    t0.current = performance.now() - prog.current * HOLD_MS;
    raf.current = requestAnimationFrame(loop);
  };
  const stop = () => {
    if (!raf.current) return;
    cancelAnimationFrame(raf.current);
    const back = () => { paint(Math.max(0, prog.current - 0.07)); raf.current = prog.current > 0 ? requestAnimationFrame(back) : 0; };
    back();
  };
  return (
    <button ref={el} type="button" className="hold" onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
      onClick={(e) => { if ((e.detail === 0 || reducedMotion()) && valid()) onDone(); }}>
      <span className="hold__a">Hold to book</span>
      <span className="hold__b" aria-hidden="true">Hold to book</span>
    </button>
  );
}

/** Rotary booking: scrub a day, turn the dial to a time, hold to book, get a test-report receipt. */
export default function Scheduler() {
  const tz = useMemo(visitorTz, []);
  const days = useMemo(() => nextDays(HORIZON, tz), [tz]);
  const [slots, setSlots] = useState([]);
  const [state, setState] = useState('loading'); // loading | ready | error
  const [load, setLoad] = useState(0);
  const [day, setDay] = useState('');
  const [slot, setSlot] = useState('');
  const [step, setStep] = useState('pick'); // pick | details | run | done
  const [form, setForm] = useState({ name: '', email: '', notes: '' });
  const [lines, setLines] = useState([]);
  const [err, setErr] = useState('');
  const formEl = useRef(null);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);

  useEffect(() => {
    let live = true;
    const [y, m, d] = days[0].split('-').map(Number);
    const from = new Date(Date.UTC(y, m - 1, d) - 86400000).toISOString();
    const to = new Date(Date.UTC(y, m - 1, d + HORIZON + 1)).toISOString();
    setState('loading');
    getSlots(from, to).then((list) => { if (live) { setSlots(list); setState('ready'); } }).catch(() => live && setState('error'));
    return () => { live = false; };
  }, [days, load]);

  const byDay = useMemo(() => {
    const map = new Map();
    slots.forEach((iso) => { const k = dayKey(new Date(iso), tz); if (!map.has(k)) map.set(k, []); map.get(k).push(iso); });
    map.forEach((list) => list.sort());
    return map;
  }, [slots, tz]);
  const counts = useMemo(() => new Map([...byDay].map(([k, v]) => [k, v.length])), [byDay]);
  const today = byDay.get(day) || [];

  // Start on the soonest open day, with its first time under the needle
  useEffect(() => {
    if (state !== 'ready') return;
    if (!day || !byDay.has(day)) { const k = days.find((x) => byDay.has(x)); setDay(k || ''); setSlot(k ? byDay.get(k)[0] : ''); } else if (!slot || !byDay.get(day).includes(slot)) setSlot(byDay.get(day)[0]);
  }, [state, byDay, days, day, slot]);

  // Switching day keeps the needle near the same time of day
  const chooseDay = (k) => {
    const list = byDay.get(k) || [];
    const want = slot ? minutesOfDay(slot, tz) : -1;
    let best = list[0]; let bd = 99999;
    if (want >= 0) list.forEach((iso) => { const dd = Math.abs(minutesOfDay(iso, tz) - want); if (dd < bd) { bd = dd; best = iso; } });
    setDay(k); setSlot(best || '');
  };

  const when = slot ? `${dayLabel(dayKey(new Date(slot), tz), { weekday: 'long', day: 'numeric', month: 'long' })}, ${clockText(slot, tz)}` : '';
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const valid = () => formEl.current?.reportValidity() ?? true;

  const book = async () => {
    if (step !== 'details' || formEl.current?.elements.website?.value) return; // the hidden "website" field is a trap for bots
    const email = form.email.trim();
    setStep('run'); setErr('');
    const names = [`Holding ${clockText(slot, tz)}`, 'Checking the calendar', 'Creating the video link', `Sending the invite to ${email}`];
    const result = createBooking({ start: slot, name: form.name.trim(), email, notes: form.notes.trim(), tz }).then(() => ({ ok: true }), (x) => ({ ok: false, x }));
    for (let i = 0; i < names.length; i += 1) {
      if (!alive.current) return;
      setLines(names.slice(0, i + 1).map((t, j) => ({ t, s: j < i ? 'ok' : 'run' })));
      if (i < names.length - 1) await wait(560);
    }
    const r = await result;
    if (!alive.current) return;
    if (r.ok) {
      setLines(names.map((t) => ({ t, s: 'ok' })));
      await wait(650);
      if (alive.current) setStep('done');
    } else {
      setLines(names.map((t, j) => ({ t, s: j < names.length - 1 ? 'ok' : 'bad' })));
      if (r.x?.code === 'taken') { setErr('That time was just taken. Please pick another.'); setSlot(''); setLoad((n) => n + 1); await wait(1100); if (alive.current) setStep('pick'); } else setErr(`Could not book that. Try again, or email ${profile.email}.`);
    }
  };

  const mode = step === 'done' ? 'pass' : 'idle';
  const readOnly = step !== 'pick';

  return (
    <div className="sch" data-step={step}>
      {bookingMode === 'mock' && <p className="sch__demo"><b>Design preview.</b> These times are samples. Nothing is booked and no email is sent.</p>}

      {step === 'pick' && <DayRuler days={days} counts={counts} value={day} onChange={chooseDay} />}
      {state === 'error' && <p className="sch__hint" role="alert">Couldn’t load times. Refresh, or email {profile.email}.</p>}
      {state === 'ready' && !byDay.size && <p className="sch__hint">No open times right now. Please email {profile.email}.</p>}

      <div className="sch__stage" data-step={step}>
        <Dial slots={today} value={slot} onChange={setSlot} onEnter={() => step === 'pick' && slot && setStep('details')} tz={tz} day={day} readOnly={readOnly} mode={mode} />

        {step === 'pick' && (
          <div className="sch__bar sch__panel">
            <p>{err ? <span className="sch__err" role="alert">{err}</span> : <><b>Turn the dial</b> to choose a time. <span>{tzLong(tz)}</span></>}</p>
            <button type="button" className="btn btn--sun" disabled={!slot} onClick={() => setStep('details')}>Continue</button>
          </div>
        )}

        {step === 'details' && (
          <form ref={formEl} className="sch__form sch__panel" onSubmit={(e) => { e.preventDefault(); book(); }}>
            <button type="button" className="sch__back" onClick={() => setStep('pick')}>‹ Change time</button>
            <p className="sch__when"><Tick /> {when}</p>
            <label htmlFor="sch-name">Your name</label>
            <input id="sch-name" name="name" required autoComplete="name" maxLength={80} value={form.name} onChange={set('name')} />
            <label htmlFor="sch-email">Email</label>
            <input id="sch-email" name="email" type="email" required autoComplete="email" maxLength={120} value={form.email} onChange={set('email')} />
            <label htmlFor="sch-notes">What would you like to talk about? <small>Optional</small></label>
            <textarea id="sch-notes" name="notes" rows={3} maxLength={500} value={form.notes} onChange={set('notes')} />
            <input className="sch__trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <HoldToBook onDone={book} valid={valid} />
            <small className="sch__fine">Press and hold, or press Enter.</small>
          </form>
        )}

        {step === 'run' && (
          <div className="sch__panel sch__run">
            <h3>Running the booking</h3>
            <ol className="sch__log" aria-live="polite">
              {lines.map((l) => (
                <li key={l.t} data-s={l.s}><i aria-hidden="true">{l.s === 'ok' ? <Tick /> : l.s === 'bad' ? <Close /> : null}</i>{l.t}</li>
              ))}
            </ol>
            {err && (
              <>
                <p className="sch__err" role="alert">{err}</p>
                {!err.startsWith('That time') && <button type="button" className="btn btn--sun" onClick={() => setStep('details')}>Try again</button>}
              </>
            )}
          </div>
        )}

        {step === 'done' && (
          <div className="sch__panel sch__done" role="status">
            <div className="sch__ticket">
              <header><b>Test report</b><span>Quality chat with Umang</span></header>
              <dl>
                <div><dt>When</dt><dd>{when}</dd></div>
                <div><dt>Time zone</dt><dd>{tzLong(tz)}</dd></div>
                <div><dt>Length</dt><dd>30 minutes, video</dd></div>
                <div><dt>Result</dt><dd className="sch__pass"><Tick /> PASS · booked</dd></div>
              </dl>
            </div>
            <p className="sch__note">A calendar invite with the video link is on its way to <b>{form.email}</b>.</p>
          </div>
        )}
      </div>
    </div>
  );
}
