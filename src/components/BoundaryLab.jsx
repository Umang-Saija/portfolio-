import { useEffect, useRef, useState } from 'react';
import { Tick } from './Icons';

const MIN = 1;
const MAX = 100;
const SCALE = 110;
const CASES = [0, 1, 2, 99, 100, 101];

function verdict(v) {
  if (v < MIN) return { ok: false, cls: 'bad', text: 'Invalid', why: 'Below the minimum. Must be rejected.' };
  if (v > MAX) return { ok: false, cls: 'bad', text: 'Invalid', why: 'Above the maximum. Must be rejected.' };
  if (v === MIN) return { ok: true, cls: 'ok', text: 'Valid', why: 'Lower boundary. The first accepted value.' };
  if (v === MAX) return { ok: true, cls: 'ok', text: 'Valid', why: 'Upper boundary. The last accepted value.' };
  if (v === MIN + 1) return { ok: true, cls: 'ok', text: 'Valid', why: 'Just inside the lower boundary.' };
  if (v === MAX - 1) return { ok: true, cls: 'ok', text: 'Valid', why: 'Just inside the upper boundary.' };
  return { ok: true, cls: 'ok', text: 'Valid', why: 'Typical value. Any one stands in for the whole class.' };
}

/**
 * "Try to break it": equivalence partitioning + boundary value analysis, live.
 * The rule (1–100) is an example, not a claim about any client system.
 */
export default function BoundaryLab() {
  const [v, setV] = useState(50);
  const [tested, setTested] = useState(() => new Set());
  const [running, setRunning] = useState(false);
  const timers = useRef([]);
  const verdictNow = verdict(v);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const mark = (val) => {
    if (CASES.includes(val)) setTested((t) => new Set(t).add(val));
  };

  const onChange = (e) => {
    const n = Number(e.target.value);
    setV(n);
    mark(n);
  };

  const run = () => {
    if (running) return;
    timers.current.forEach(clearTimeout);
    setTested(new Set());
    setRunning(true);
    CASES.forEach((c, i) => {
      timers.current.push(
        setTimeout(() => {
          setV(c);
          setTested((t) => new Set(t).add(c));
          if (i === CASES.length - 1) setRunning(false);
        }, 500 + i * 850),
      );
    });
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    setRunning(false);
    setTested(new Set());
    setV(50);
  };

  const pct = (n) => `${(n / SCALE) * 100}%`;

  return (
    <div className="lab theme-void" data-lens="small">
      <div className="lab__head">
        <p className="label lab__tag">Interactive · boundary value analysis</p>
        <h3 className="lab__title">Try to <em>break</em> it.</h3>
        <p className="lab__lead">
          A bulk-reorder quantity field accepts <b className="mono">1–100</b> (an example rule). Drag the probe, or run the
          six cases a tester reaches for first. <span className="lab__math">Three partitions, six tests, instead of 111 inputs.</span>
        </p>
      </div>

      <div className="lab__bench">
        <div className="lab__readout" aria-live="polite">
          <output className={`lab__num mono lab__num--${verdictNow.cls}`} htmlFor="probe">{v}</output>
          <div>
            <p className={`lab__verdict lab__verdict--${verdictNow.cls}`}>{verdictNow.text}</p>
            <p className="lab__why">{verdictNow.why}</p>
          </div>
        </div>

        <div className="lab__track">
          <div className="lab__zones" aria-hidden="true">
            <i className="z z--bad" style={{ left: 0, width: pct(MIN) }} />
            <i className="z z--ok" style={{ left: pct(MIN), width: pct(MAX - MIN) }} />
            <i className="z z--bad" style={{ left: pct(MAX), right: 0 }} />
            {CASES.map((c) => (
              <i key={c} className={`tick ${tested.has(c) ? 'tick--hit' : ''}`} style={{ left: pct(c) }}>
                <em className="mono">{c}</em>
              </i>
            ))}
          </div>
          <input
            id="probe"
            className="lab__range"
            type="range"
            min="0"
            max={SCALE}
            step="1"
            value={v}
            onChange={onChange}
            aria-label="Quantity probe, 0 to 110. Valid range is 1 to 100."
          />
        </div>

        <ul className="lab__cases">
          {CASES.map((c) => {
            const vd = verdict(c);
            return (
              <li key={c} className={`lc ${tested.has(c) ? 'lc--hit' : ''} lc--${vd.cls}`}>
                <span className="lc__v mono">{c}</span>
                <span className="lc__r">{vd.ok ? 'accept' : 'reject'}</span>
                <span className="lc__t"><Tick /></span>
              </li>
            );
          })}
        </ul>

        <div className="lab__actions">
          <button type="button" className="lab__btn lab__btn--go" onClick={run} disabled={running}>
            {running ? 'Running…' : 'Run the six cases'}
          </button>
          <button type="button" className="lab__btn" onClick={reset}>Reset</button>
          <p className="lab__count mono" aria-live="polite">{tested.size}/6 boundary cases tested</p>
        </div>
      </div>
    </div>
  );
}
