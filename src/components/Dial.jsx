import { useMemo, useRef } from 'react';
import { clock, clockText, minutesOfDay, dayLabel, tzLong } from '../lib/time';
import { Tick } from './Icons';

// A 24-hour dial with noon at the top and midnight at the bottom. Each of the 48 half-hours is a notch:
// bright when the time is open, dim when it is taken or outside working hours.
const C = 280; // centre of the 560 box
const polar = (r, deg) => [C + r * Math.sin((deg * Math.PI) / 180), C - r * Math.cos((deg * Math.PI) / 180)];
const angleOf = (min) => ((min - 720) / 1440) * 360;
const line = (r1, r2, deg) => { const [x1, y1] = polar(r1, deg); const [x2, y2] = polar(r2, deg); return { x1, y1, x2, y2 }; };
const RING = 190;
const CIRC = 2 * Math.PI * RING;
const hourWord = (h) => `${h % 12 || 12}${h < 12 ? 'a' : 'p'}`;
const SEAL = 'QUALITY CHAT WITH UMANG · 30 MIN · VIDEO CALL · ';

export default function Dial({ slots, value, onChange, onEnter, tz, day, readOnly = false, mode = 'idle' }) {
  const svg = useRef(null);
  const drag = useRef(false);

  const open = useMemo(() => slots.map((iso) => ({ iso, min: minutesOfDay(iso, tz) })).sort((a, b) => a.min - b.min), [slots, tz]);
  const openByMin = useMemo(() => new Map(open.map((o) => [o.min, o.iso])), [open]);
  const idx = open.findIndex((o) => o.iso === value);
  const cur = idx >= 0 ? open[idx] : null;
  const first = open[0]; const last = open[open.length - 1];
  const hours = useMemo(() => {
    const hs = [...new Set(open.filter((o) => o.min % 60 === 0).map((o) => o.min / 60))];
    return hs.length > 8 ? hs.filter((h) => h % 2 === 0) : hs;
  }, [open]);

  const pick = (e) => {
    if (readOnly || !open.length) return;
    const r = svg.current.getBoundingClientRect();
    const deg = (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
    const min = (((deg / 360) * 1440 + 720) % 1440 + 1440) % 1440;
    let best = open[0]; let bd = 9999;
    open.forEach((o) => { const d = Math.min(Math.abs(o.min - min), 1440 - Math.abs(o.min - min)); if (d < bd) { bd = d; best = o; } });
    if (best.iso !== value) onChange(best.iso);
  };
  const key = (e) => {
    if (readOnly || !open.length) return;
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (step) { e.preventDefault(); onChange(open[Math.min(open.length - 1, Math.max(0, (idx < 0 ? 0 : idx) + step))].iso); } else if (e.key === 'Home') { e.preventDefault(); onChange(first.iso); } else if (e.key === 'End') { e.preventDefault(); onChange(last.iso); } else if (e.key === 'Enter' && onEnter) { e.preventDefault(); onEnter(); }
  };

  const a0 = first ? angleOf(first.min) : 0;
  const a1 = cur ? angleOf(cur.min) : a0;
  const sweep = Math.max(0, ((a1 - a0) / 360) * CIRC);
  const c = cur ? clock(cur.iso, tz) : null;
  const win = first && last ? [first.min, last.min] : [0, 0];

  return (
    <div className="rdial" data-mode={mode} data-readonly={readOnly || undefined}>
      <div
        className="rdial__hit" role="slider" tabIndex={readOnly ? -1 : 0} aria-label="Time of day"
        aria-orientation="horizontal" aria-valuemin={0} aria-valuemax={Math.max(0, open.length - 1)} aria-valuenow={Math.max(0, idx)}
        aria-valuetext={cur ? `${clockText(cur.iso, tz)}, ${dayLabel(day, { weekday: 'long', day: 'numeric', month: 'long' })}` : 'No time chosen'}
        onKeyDown={key}
      >
        <svg ref={svg} viewBox="0 0 560 560" aria-hidden="true"
          onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); pick(e); }}
          onPointerMove={(e) => drag.current && pick(e)}
          onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }}>
          <defs>
            <radialGradient id="dial-disc" cx="50%" cy="38%" r="70%">
              <stop offset="0" stopColor="#2a2a3a" stopOpacity=".92" /><stop offset="1" stopColor="#0d0e15" stopOpacity=".96" />
            </radialGradient>
            <path id="dial-seal" d={`M ${C} ${C} m -160 0 a 160 160 0 1 1 320 0 a 160 160 0 1 1 -320 0`} />
          </defs>

          <circle className="rdial__rim" cx={C} cy={C} r="262" />
          <circle className="rdial__rim dial__rim--b" cx={C} cy={C} r="150" />
          <circle className="rdial__disc" cx={C} cy={C} r="138" fill="url(#dial-disc)" />
          <text className="rdial__seal"><textPath href="#dial-seal" startOffset="0">{SEAL.repeat(2)}</textPath></text>

          <g className="rdial__ticks">
            {Array.from({ length: 48 }, (_, k) => {
              const min = k * 30; const deg = angleOf(min);
              const iso = openByMin.get(min);
              const inWin = min >= win[0] && min <= win[1];
              const cls = iso ? 'n n--open' : inWin ? 'n n--taken' : 'n n--off';
              const [r1, r2] = iso ? [206, 236] : inWin ? [218, 236] : [226, 236];
              return <line key={min} className={cls} style={{ '--i': k }} data-sel={iso && iso === value ? '' : undefined} {...line(r1, r2, deg)} />;
            })}
          </g>

          {hours.map((h) => { const [x, y] = polar(256, angleOf(h * 60)); return <text key={h} className="rdial__hr" x={x} y={y} textAnchor="middle" dominantBaseline="central">{hourWord(h)}</text>; })}

          {cur && (
            <>
              <circle className="rdial__sweep" cx={C} cy={C} r={RING} strokeDasharray={`${sweep} ${CIRC}`} transform={`rotate(${a0 - 90} ${C} ${C})`} />
              <g className="rdial__hand" style={{ transform: `rotate(${a1}deg)`, transformOrigin: `${C}px ${C}px` }}>
                <line x1={C} y1={C - 150} x2={C} y2={C - 200} />
                <circle className="rdial__halo" cx={C} cy={C - 218} r="24" />
                <circle className="rdial__knob" cx={C} cy={C - 218} r="13" />
              </g>
            </>
          )}
        </svg>

        <div className="rdial__read" aria-hidden="true">
          {mode === 'pass' ? (
            <>
              <div className="rdial__burst">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ '--a': `${i * 10}deg` }} />)}</div>
              <span className="rdial__pass"><Tick /></span>
              <b className="rdial__stamp">PASS</b>
              <em>booked</em>
            </>
          ) : (
            <>
              <small>{day ? dayLabel(day, { weekday: 'short', day: 'numeric', month: 'short' }) : '—'}</small>
              <b key={c ? c.t + c.ap : 'none'} className="rdial__time">{c ? <>{c.t}<i>{c.ap}</i></> : '—:—'}</b>
              <em>30 min · video</em>
            </>
          )}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{cur ? `${clockText(cur.iso, tz)} selected` : ''} {tz ? tzLong(tz) : ''}</p>
    </div>
  );
}
