import { useEffect, useRef, useState } from 'react';
import { Tick } from './Icons';

const MIN = 1;
const MAX = 100;
const SCALE = 110;
const CASES = [0, 1, 2, 99, 100, 101];

function verdict(v) {
  if (v < MIN) return { ok: false, text: 'Invalid', why: 'Below the minimum. Must be rejected.' };
  if (v > MAX) return { ok: false, text: 'Invalid', why: 'Above the maximum. Must be rejected.' };
  if (v === MIN) return { ok: true, text: 'Valid', why: 'Lower boundary. The first accepted value.' };
  if (v === MAX) return { ok: true, text: 'Valid', why: 'Upper boundary. The last accepted value.' };
  if (v === MIN + 1) return { ok: true, text: 'Valid', why: 'Just inside the lower boundary.' };
  if (v === MAX - 1) return { ok: true, text: 'Valid', why: 'Just inside the upper boundary.' };
  return { ok: true, text: 'Valid', why: 'Typical value. Any one stands in for the whole class.' };
}

/**
 * Equivalence partitioning + boundary value analysis, live.
 * The rule (1–100) is an example, not a claim about any client system.
 */
export default function BoundaryLab() {
  const [v, setV] = useState(50);
  const [tested, setTested] = useState(() => new Set());
  const [running, setRunning] = useState(false);
  const timers = useRef([]);
  const now = verdict(v);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const onChange = (e) => {
    const n = Number(e.target.value);
    setV(n);
    if (CASES.includes(n)) setTested((t) => new Set(t).add(n));
  };

  const run = () => {
    if (running) return;
    timers.current.forEach(clearTimeout);
    setTested(new Set());
    setRunning(true);
    CASES.forEach((c, i) => {
      timers.current.push(setTimeout(() => {
        setV(c);
        setTested((t) => new Set(t).add(c));
        if (i === CASES.length - 1) setRunning(false);
      }, 450 + i * 800));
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
    <div className="lab">
      <div className="lab__intro">
        <h3 className="lab__title disp">Or break<br />a boundary.</h3>
        <p className="lab__lead">
          A bulk-reorder quantity field accepts <b>1–100</b> (an example rule). Drag the probe, or run the six cases a tester reaches for first.
          Three partitions, six tests, instead of 111 inputs.
        </p>
      </div>

      <div className="lab__bench">
        <div className="lab__readout" aria-live="polite">
          <output className={`lab__num lab__num--${now.ok ? 'ok' : 'bad'}`} htmlFor="probe">{v}</output>
          <div>
            <p className={`lab__verdict lab__verdict--${now.ok ? 'ok' : 'bad'}`}>{now.text}</p>
            <p className="lab__why">{now.why}</p>
          </div>
        </div>

        <div className="lab__track">
          <div className="lab__zones" aria-hidden="true">
            <i className="z z--bad" style={{ left: 0, width: pct(MIN) }} />
            <i className="z z--ok" style={{ left: pct(MIN), width: pct(MAX - MIN) }} />
            <i className="z z--bad" style={{ left: pct(MAX), right: 0 }} />
            {CASES.map((c) => (
              <i key={c} className={`tick ${tested.has(c) ? 'tick--hit' : ''}`} style={{ left: pct(c) }}><em>{c}</em></i>
            ))}
          </div>
          <input
            id="probe" className="lab__range" type="range" min="0" max={SCALE} step="1" value={v} onChange={onChange}
            aria-label="Quantity probe, 0 to 110. Valid range is 1 to 100."
          />
        </div>

        <ul className="lab__cases">
          {CASES.map((c) => {
            const vd = verdict(c);
            return (
              <li key={c} className={`lc ${tested.has(c) ? 'lc--hit' : ''} lc--${vd.ok ? 'ok' : 'bad'}`}>
                <span className="lc__v">{c}</span>
                <span className="lc__r">{vd.ok ? 'accept' : 'reject'}</span>
                <span className="lc__t"><Tick /></span>
              </li>
            );
          })}
        </ul>

        <div className="lab__actions">
          <button type="button" className="btn btn--sun" onClick={run} disabled={running}>{running ? 'Running…' : 'Run the six cases'}</button>
          <button type="button" className="btn btn--line" onClick={reset}>Reset</button>
          <p className="lab__count" aria-live="polite">{tested.size}/6 boundary cases tested</p>
        </div>
      </div>
    </div>
  );
}
