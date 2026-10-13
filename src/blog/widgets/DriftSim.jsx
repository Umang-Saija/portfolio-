import { useEffect, useRef, useState } from 'react';
import { simulate, money } from '../money';
import { Lab, reduced } from './ui';

const TOTAL = 10000;
const PER_FRAME = 250;

/**
 * Ten thousand made-up orders through two systems: the cart discounts the order total, the ERP adds up the per-line
 * discounts. Both are "correct". The counters are the live result of running them, in your browser.
 */
export default function DriftSim() {
  const [s, setS] = useState(null);
  const [seed, setSeed] = useState(2026);
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const run = (sd) => {
    cancelAnimationFrame(raf.current);
    setSeed(sd);
    if (reduced()) { setS({ ...simulate(TOTAL, sd) }); return; }
    let state = simulate(PER_FRAME, sd);
    setS({ ...state });
    const step = () => {
      state = simulate(PER_FRAME, sd, state);
      setS({ ...state });
      if (state.done < TOTAL) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  const done = s && s.done >= TOTAL;
  const pct = s ? (s.mismatched / s.done) * 100 : 0;

  return (
    <Lab title="Ten thousand orders later" tone="tangerine" className="drift">
      <div className="drift__meters" aria-live="polite">
        <div className="meter"><span className="meter__n num">{s ? s.done.toLocaleString('en-US') : '0'}</span><span className="meter__k">orders run</span></div>
        <div className="meter is-hot"><span className="meter__n num">{s ? s.mismatched.toLocaleString('en-US') : '0'}</span><span className="meter__k">cart and ERP disagree</span></div>
        <div className="meter"><span className="meter__n num">{s ? `${pct.toFixed(1)}%` : '0%'}</span><span className="meter__k">of all orders</span></div>
        <div className="meter"><span className="meter__n num">{s ? money(s.drift) : '$0.00'}</span><span className="meter__k">to reconcile by hand</span></div>
      </div>
      <div className="drift__bar" aria-hidden="true"><i style={{ width: `${s ? (s.done / TOTAL) * 100 : 0}%` }} /></div>
      <div className="drift__actions">
        <button type="button" className="btn" onClick={() => run(seed)} disabled={s && !done}>{s ? 'Run it again' : 'Run 10,000 orders'}</button>
        {done && <button type="button" className="btn btn--line" onClick={() => run((Math.random() * 2 ** 31) >>> 0)}>New random orders</button>}
      </div>
      {done && s.sample && (
        <p className="drift__say">
          Worst order in this run: {s.sample.prices.length} lines, {s.sample.pct}% off a {money(s.sample.subtotal)} subtotal. The cart took off {money(s.sample.order)}; the order lines add up to {money(s.sample.linesSum)}. No single order is ever off by more than {money(s.worst)}, which is exactly why nobody files the bug.
        </p>
      )}
      <p className="drift__fine">Orders have 1 to 5 lines, store-style prices from $4.99 to $89.99, some quantities above one, and a 10 to 30% order discount. Rounding is half away from zero in both systems; only <em>where</em> they round differs.</p>
    </Lab>
  );
}
