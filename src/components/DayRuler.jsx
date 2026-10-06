import { useEffect, useRef } from 'react';
import { dayLabel } from '../lib/time';

/** A scrubbable strip of upcoming days. Each card carries a little bar chart of how many times are open. */
export default function DayRuler({ days, counts, value, onChange }) {
  const strip = useRef(null);
  const sel = useRef(null);

  useEffect(() => {
    const s = strip.current; const b = sel.current;
    if (s && b) s.scrollTo({ left: b.offsetLeft - s.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' });
  }, [value]);

  const nudge = (dir) => strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <div className="ruler">
      <button type="button" className="ruler__arrow" onClick={() => nudge(-1)} aria-label="Earlier days">‹</button>
      <div className="ruler__strip" ref={strip}>
        {days.map((k, i) => {
          const n = counts.get(k) || 0;
          const dom = Number(k.slice(8));
          const month = i === 0 || dom === 1;
          return (
            <span className="ruler__item" key={k}>
              {month && <i className="ruler__mo">{dayLabel(k, { month: 'short' })}</i>}
              <button type="button" ref={value === k ? sel : null} className="ruler__day" disabled={!n} aria-pressed={value === k}
                aria-label={`${dayLabel(k, { weekday: 'long', day: 'numeric', month: 'long' })}, ${n ? `${n} times open` : 'no times'}`} onClick={() => onChange(k)}>
                <small>{dayLabel(k, { weekday: 'short' })}</small>
                <b>{dom}</b>
                <span className="ruler__bars" aria-hidden="true">{Array.from({ length: 6 }, (_, j) => <u key={j} data-on={j < Math.ceil(n / 3) || undefined} />)}</span>
              </button>
            </span>
          );
        })}
      </div>
      <button type="button" className="ruler__arrow" onClick={() => nudge(1)} aria-label="Later days">›</button>
    </div>
  );
}
