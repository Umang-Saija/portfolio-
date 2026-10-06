import { useEffect, useMemo, useRef, useState } from 'react';
import { getSlots, createBooking, bookingMode } from '../lib/booking';
import { profile } from '../data/content';
import { Tick } from './Icons';

const pad = (n) => String(n).padStart(2, '0');
const visitorTz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || profile.timeZone; } catch { return profile.timeZone; } };
const dayKey = (date, tz) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
const timeLabel = (iso, tz) => new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(new Date(iso));
const dayLabel = (key, opts) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...opts }).format(new Date(`${key}T00:00:00Z`));
const tzLong = (tz, iso) => new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'long' }).formatToParts(new Date(iso)).find((p) => p.type === 'timeZoneName')?.value || tz;
const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS_AHEAD = 2;

/** Day and time picker, then a short form, then a "test report" receipt. Replaces Calendly's white card. */
export default function Scheduler() {
  const tz = useMemo(visitorTz, []);
  const today = dayKey(new Date(), tz);
  const [ty, tm] = today.split('-').map(Number);
  const [view, setView] = useState({ y: ty, m: tm - 1 }); // m is 0-based
  const [slots, setSlots] = useState([]);
  const [state, setState] = useState('loading'); // loading | ready | error
  const [day, setDay] = useState('');
  const [slot, setSlot] = useState('');
  const [step, setStep] = useState('pick'); // pick | details | done
  const [form, setForm] = useState({ name: '', email: '', notes: '' });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const cache = useRef(new Map());

  const offset = (view.y - ty) * 12 + (view.m - (tm - 1));

  useEffect(() => {
    const key = `${view.y}-${view.m}`;
    let live = true;
    const apply = (list) => {
      if (!live) return;
      setSlots(list); setState('ready');
      setDay((d) => (d && list.some((s) => dayKey(new Date(s), tz) === d) ? d : ''));
    };
    if (cache.current.has(key)) { apply(cache.current.get(key)); return undefined; }
    setState('loading');
    const from = new Date(Date.UTC(view.y, view.m, 1) - 86400000).toISOString();
    const to = new Date(Date.UTC(view.y, view.m + 1, 1) + 86400000).toISOString();
    getSlots(from, to).then((list) => { cache.current.set(key, list); apply(list); }).catch(() => live && setState('error'));
    return () => { live = false; };
  }, [view, tz]);

  const byDay = useMemo(() => {
    const map = new Map();
    slots.forEach((iso) => { const k = dayKey(new Date(iso), tz); if (!map.has(k)) map.set(k, []); map.get(k).push(iso); });
    return map;
  }, [slots, tz]);

  // Open the soonest day with times, so the right-hand column is never empty
  useEffect(() => {
    if (state !== 'ready' || day) return;
    const first = [...byDay.keys()].sort().find((k) => k >= today && k.startsWith(`${view.y}-${pad(view.m + 1)}`));
    if (first) setDay(first);
  }, [state, day, byDay, today, view]);

  const first = new Date(Date.UTC(view.y, view.m, 1));
  const lead = (first.getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const monthName = dayLabel(`${view.y}-${pad(view.m + 1)}-01`, { month: 'long', year: 'numeric' });
  const move = (n) => { setView((v) => { const d = new Date(Date.UTC(v.y, v.m + n, 1)); return { y: d.getUTCFullYear(), m: d.getUTCMonth() }; }); setDay(''); };
  const times = day ? byDay.get(day) || [] : [];

  const pickTime = (iso) => { setSlot(iso); setStep('details'); setErr(''); };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (busy || e.currentTarget.elements.website?.value) return; // the hidden "website" field is a trap for bots
    setBusy(true); setErr('');
    try {
      await createBooking({ start: slot, name: form.name.trim(), email: form.email.trim(), notes: form.notes.trim(), tz });
      setStep('done');
    } catch (x) {
      if (x.code === 'taken') { cache.current.clear(); setSlots((s) => s.filter((i) => i !== slot)); setStep('pick'); setErr('That time was just taken. Please pick another.'); } else setErr(`Could not book that. Please try again, or email ${profile.email}.`);
    } finally { setBusy(false); }
  };

  const when = slot ? `${dayLabel(dayKey(new Date(slot), tz), { weekday: 'long', day: 'numeric', month: 'long' })}, ${timeLabel(slot, tz)}` : '';

  return (
    <div className="sch" data-step={step}>
      {bookingMode === 'mock' && <p className="sch__demo"><b>Design preview.</b> These times are samples. Nothing is booked and no email is sent.</p>}

      {step === 'done' ? (
        <div className="sch__done" role="status">
          <div className="sch__ticket">
            <header><b>Test report</b><span>Quality chat with Umang</span></header>
            <dl>
              <div><dt>When</dt><dd>{when}</dd></div>
              <div><dt>Time zone</dt><dd>{tzLong(tz, slot)}</dd></div>
              <div><dt>Length</dt><dd>30 minutes, video</dd></div>
              <div><dt>Result</dt><dd className="sch__pass"><Tick /> PASS · booked</dd></div>
            </dl>
          </div>
          <p className="sch__note">A calendar invite with the video link is on its way to <b>{form.email}</b>.</p>
        </div>
      ) : (
        <div className="sch__grid">
          <section className="sch__cal" aria-label="Choose a day">
            <header className="sch__head">
              <h3>Pick a day</h3>
              <div className="sch__nav">
                <button type="button" onClick={() => move(-1)} disabled={offset <= 0} aria-label="Previous month">‹</button>
                <span>{monthName}</span>
                <button type="button" onClick={() => move(1)} disabled={offset >= MONTHS_AHEAD} aria-label="Next month">›</button>
              </div>
            </header>
            <div className="sch__dow" aria-hidden="true">{WEEK.map((w) => <span key={w}>{w}</span>)}</div>
            <div className="sch__days">
              {Array.from({ length: lead }, (_, i) => <i key={`l${i}`} />)}
              {Array.from({ length: count }, (_, i) => {
                const k = `${view.y}-${pad(view.m + 1)}-${pad(i + 1)}`;
                const n = byDay.get(k)?.length || 0;
                return (
                  <button key={k} type="button" className="sch__day" disabled={!n} aria-pressed={day === k} data-today={k === today || undefined}
                    aria-label={n ? `${dayLabel(k, { weekday: 'long', day: 'numeric', month: 'long' })}, ${n} times open` : `${dayLabel(k, { weekday: 'long', day: 'numeric', month: 'long' })}, no times`}
                    onClick={() => { setDay(k); setStep('pick'); setErr(''); }}>
                    {i + 1}
                  </button>
                );
              })}
            </div>
            {state === 'loading' && <p className="sch__hint">Finding open times…</p>}
            {state === 'error' && <p className="sch__hint" role="alert">Couldn’t load times. Refresh, or email {profile.email}.</p>}
            {state === 'ready' && !byDay.size && <p className="sch__hint">No open times this month. Try the next one, or email {profile.email}.</p>}
          </section>

          <section className="sch__side" aria-live="polite">
            {step === 'pick' && (
              <>
                <h3>{day ? dayLabel(day, { weekday: 'long', day: 'numeric', month: 'long' }) : 'Open times'}</h3>
                <p className="sch__tz">{tzLong(tz, `${today}T12:00:00Z`)} · 30 min</p>
                {err && <p className="sch__err" role="alert">{err}</p>}
                {times.length > 0 ? (
                  <ul className="sch__times">
                    {times.map((iso) => <li key={iso}><button type="button" className="sch__time" onClick={() => pickTime(iso)}>{timeLabel(iso, tz)}</button></li>)}
                  </ul>
                ) : <p className="sch__hint">{state === 'ready' ? 'Pick a highlighted day to see its times.' : ' '}</p>}
              </>
            )}

            {step === 'details' && (
              <form className="sch__form" onSubmit={submit}>
                <button type="button" className="sch__back" onClick={() => setStep('pick')}>‹ Change time</button>
                <p className="sch__when"><Tick /> {when}</p>
                <label htmlFor="sch-name">Your name</label>
                <input id="sch-name" name="name" required autoComplete="name" maxLength={80} value={form.name} onChange={set('name')} />
                <label htmlFor="sch-email">Email</label>
                <input id="sch-email" name="email" type="email" required autoComplete="email" maxLength={120} value={form.email} onChange={set('email')} />
                <label htmlFor="sch-notes">What would you like to talk about? <small>Optional</small></label>
                <textarea id="sch-notes" name="notes" rows={3} maxLength={500} value={form.notes} onChange={set('notes')} />
                <input className="sch__trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                {err && <p className="sch__err" role="alert">{err}</p>}
                <button type="submit" className="btn btn--sun" disabled={busy}>{busy ? 'Booking…' : 'Book the call'}</button>
              </form>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
