import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../lib/gsap';
import { Tick } from './Icons';

const MIN = 1;
const MAX = 100;
const SCALE = 110;
const CASES = [0, 1, 2, 99, 100, 101];
const LOW = [0, 1, 2];
const HIGH = [99, 100, 101];
const THUMB = 40; // px, must match the thumb in bench.css

function verdict(v) {
  if (v < MIN) return { ok: false, text: 'Rejected', why: 'Below the minimum. Must be rejected.' };
  if (v > MAX) return { ok: false, text: 'Rejected', why: 'Above the maximum. Must be rejected.' };
  if (v === MIN) return { ok: true, text: 'Accepted', why: 'Lower boundary. The first accepted value.' };
  if (v === MAX) return { ok: true, text: 'Accepted', why: 'Upper boundary. The last accepted value.' };
  if (v === MIN + 1) return { ok: true, text: 'Accepted', why: 'Just inside the lower boundary.' };
  if (v === MAX - 1) return { ok: true, text: 'Accepted', why: 'Just inside the upper boundary.' };
  return { ok: true, text: 'Accepted', why: 'Typical value. Any one stands in for the whole class.' };
}

const pct = (n) => `${(n / SCALE) * 100}%`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Equivalence partitioning + boundary value analysis, live: a gate with three partitions, and a zoom lens on each boundary.
 * The rule (1–100) is an example, not a claim about any client system.
 */
export default function BoundaryLab() {
  const [v, setV] = useState(50);
  const [tested, setTested] = useState(() => new Set());
  const [running, setRunning] = useState(false);
  const run_ = useRef(0); // bumping this cancels a run in progress
  const raf = useRef(0);
  const now = verdict(v);
  const done = tested.size === CASES.length;
  const nearLo = v <= MIN + 1 && v >= MIN - 1;
  const nearHi = v >= MAX - 1 && v <= MAX + 1;
  const tagLo = Math.abs(v - MIN) <= 6; // the flag and the boundary tag would collide, so the tag steps aside
  const tagHi = Math.abs(v - MAX) <= 6;

  useEffect(() => () => { run_.current += 1; cancelAnimationFrame(raf.current); }, []);

  const onChange = (e) => {
    const n = Number(e.target.value);
    setV(n);
    if (CASES.includes(n)) setTested((t) => new Set(t).add(n));
  };

  // the probe slides to a value, so the readout spins through every number on the way, like a counter
  const slide = (from, to, ms, id) => new Promise((resolve) => {
    if (reducedMotion() || from === to) { setV(to); resolve(); return; }
    const t0 = performance.now();
    const step = (t) => {
      if (id !== run_.current) { resolve(); return; }
      const k = Math.min(1, (t - t0) / ms);
      const e = k < 0.5 ? 2 * k * k : 1 - ((-2 * k + 2) ** 2) / 2;
      setV(Math.round(from + (to - from) * e));
      if (k < 1) raf.current = requestAnimationFrame(step); else resolve();
    };
    raf.current = requestAnimationFrame(step);
  });

  const run = async () => {
    if (running) return;
    run_.current += 1; const id = run_.current;
    setTested(new Set()); setRunning(true);
    let at = v;
    for (const c of CASES) {
      await slide(at, c, 640, id);
      if (id !== run_.current) return;
      at = c; setV(c); setTested((t) => new Set(t).add(c));
      await wait(reducedMotion() ? 520 : 460);
      if (id !== run_.current) return;
    }
    setRunning(false);
  };

  const reset = () => {
    run_.current += 1; cancelAnimationFrame(raf.current);
    setRunning(false); setTested(new Set()); setV(50);
  };

  const lens = (id, name, list, side) => (
    <figure className={`lens lens--${side}`}>
      <figcaption className="lens__cap">{name}</figcaption>
      <ul className="lens__tiles" aria-label={`${name}: ${list.join(', ')}`}>
        {list.map((c) => {
          const vd = verdict(c);
          return (
            <li key={c} className={`lc lc--${vd.ok ? 'ok' : 'bad'}${tested.has(c) ? ' lc--hit' : ''}${v === c ? ' lc--now' : ''}`}>
              <span className="lc__v">{c}</span>
              <span className="lc__r">{vd.ok ? 'accept' : 'reject'}</span>
              <span className="lc__t" aria-hidden="true"><Tick /></span>
            </li>
          );
        })}
      </ul>
    </figure>
  );

  return (
    <div className="lab">
      <div className="lab__intro">
        <h3 className="lab__title disp">Or break<br /><span className="hl">a boundary.</span></h3>
        <p className="lab__lead">
          A bulk-reorder quantity field accepts <b>1–100</b> (an example rule). Drag the probe, or run the six cases a tester reaches for first.
          Three partitions, six tests, instead of 111 inputs.
        </p>
        <ol className="lab__legend" aria-hidden="true">
          <li><i className="lg lg--bad" />Reject ≤ 0</li>
          <li><i className="lg lg--ok" />Accept 1–100</li>
          <li><i className="lg lg--bad" />Reject ≥ 101</li>
        </ol>
      </div>

      <div className="lab__rig">
        <div className="lab__top" aria-live="polite">
          <div className={`lab__meter lab__meter--${now.ok ? 'ok' : 'bad'}`}>
            <i className="lab__lamp" aria-hidden="true" />
            <output className="lab__num" htmlFor="probe">{v}</output>
          </div>
          <div className="lab__say">
            <p key={`${now.ok}-${nearLo}-${nearHi}`} className={`lab__stamp lab__stamp--${now.ok ? 'ok' : 'bad'}`}>{now.text}</p>
            <p className="lab__why">{now.why}</p>
          </div>
        </div>

        <div className="lab__gate" style={{ '--p': v / SCALE }}>
          <div className="lab__rail" aria-hidden="true">
            <i className="part part--bad" style={{ left: 0, width: pct(MIN) }} />
            <i className="part part--ok" style={{ left: pct(MIN), width: pct(MAX - MIN) }}><b>Accept</b><em>{MIN}–{MAX}</em></i>
            <i className="part part--bad" style={{ left: pct(MAX), right: 0 }}><b>Reject</b></i>
            <i className="lab__ruler" />
          </div>
          <i className={`post post--lo${nearLo ? ' post--near' : ''}${tagLo ? ' post--quiet' : ''}`} style={{ left: pct(MIN) }} aria-hidden="true"><em>Min {MIN}</em></i>
          <i className={`post post--hi${nearHi ? ' post--near' : ''}${tagHi ? ' post--quiet' : ''}`} style={{ left: pct(MAX) }} aria-hidden="true"><em>Max {MAX}</em></i>
          <span className="lab__flag" aria-hidden="true" style={{ left: `calc(var(--p) * (100% - ${THUMB}px) + ${THUMB / 2}px)` }}>{v}</span>
          <input
            id="probe" className="lab__range" type="range" min="0" max={SCALE} step="1" value={v} onChange={onChange}
            aria-label="Quantity probe, 0 to 110. Valid range is 1 to 100." aria-valuetext={`${v}, ${now.text.toLowerCase()}`}
          />
        </div>

        <div className="lab__lenses" style={{ '--p1': pct(MIN), '--p2': pct(MAX) }}>
          <i className="lab__cone lab__cone--lo" aria-hidden="true" />
          <i className="lab__cone lab__cone--hi" aria-hidden="true" />
          {lens('lo', 'Lower boundary', LOW, 'lo')}
          {lens('hi', 'Upper boundary', HIGH, 'hi')}
        </div>

        <div className="lab__actions">
          <button type="button" className="btn btn--sun" onClick={run} disabled={running}>{running ? 'Running…' : 'Run the six cases'}</button>
          <button type="button" className="btn btn--line" onClick={reset}>Reset</button>
          <div className="lab__tally" aria-live="polite">
            <span className="lab__pips" aria-hidden="true">{CASES.map((c) => <i key={c} data-on={tested.has(c) || undefined} />)}</span>
            <p className="lab__count">{done ? '6 tests cover all 111 inputs' : `${tested.size}/6 boundary cases tested`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
