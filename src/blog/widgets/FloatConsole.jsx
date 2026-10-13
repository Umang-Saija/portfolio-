import { useState } from 'react';
import { floorVictims, formatFixed, toMinor } from '../money';
import { Lab } from './ui';

// Each line is real JavaScript, run in your browser when you press Run. Nothing here is a screenshot.
const LINES = [
  { code: '0.1 + 0.2', expect: '0.3', run: () => 0.1 + 0.2 },
  { code: '19.99 * 100', expect: '1999', run: () => 19.99 * 100 },
  { code: 'Math.floor(19.99 * 100)', expect: '1999', run: () => Math.floor(19.99 * 100) },
  { code: '(1.005).toFixed(2)', expect: '"1.01"', run: () => JSON.stringify((1.005).toFixed(2)) },
  { code: 'Math.round(1.005 * 100) / 100', expect: '1.01', run: () => Math.round(1.005 * 100) / 100 },
  { code: 'Math.round(-2.5)', expect: '-3', run: () => Math.round(-2.5) },
];

/** A console of real JavaScript, a "try your own price" probe, and a scan of every price under $100. */
export default function FloatConsole() {
  const [ran, setRan] = useState(() => new Set());
  const [price, setPrice] = useState('19.99');
  const [scan, setScan] = useState(null);

  const runAll = () => setRan(new Set(LINES.map((_, i) => i)));
  const p = Number(price);
  const exact = toMinor(price, 2);
  const valid = price !== '' && Number.isFinite(p) && exact !== null && exact > 0;
  const floored = valid ? Math.floor(p * 100) : null;

  return (
    <Lab title="The console does not lie" className="console">
      <div className="console__screen" role="log" aria-label="JavaScript console">
        {LINES.map((l, i) => {
          const on = ran.has(i);
          const out = on ? String(l.run()) : '';
          const wrong = on && out !== l.expect;
          return (
            <div key={l.code} className="console__row">
              <button type="button" className="console__run" onClick={() => setRan((s) => new Set(s).add(i))} aria-label={`Run ${l.code}`} disabled={on}>
                {on ? '✓' : 'Run'}
              </button>
              <code className="console__in"><span aria-hidden="true">›</span> {l.code}</code>
              <span className="console__expect">you expect <code>{l.expect}</code></span>
              <code className={`console__out ${wrong ? 'is-wrong' : ''}`} aria-live="polite">{on ? `‹ ${out}` : ''}</code>
            </div>
          );
        })}
        <button type="button" className="console__all" onClick={runAll}>Run all six</button>
      </div>

      <div className="probe">
        <label className="probe__label" htmlFor="probe-in">Try a price of your own</label>
        <div className="probe__row">
          <span className="price">
            <span className="price__sym" aria-hidden="true">$</span>
            <input id="probe-in" className="price__in" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d.]/g, '').slice(0, 9))} />
          </span>
          {valid ? (
            <dl className="probe__out">
              <div><dt><code>price * 100</code></dt><dd><code>{String(p * 100)}</code></dd></div>
              <div className={floored !== exact ? 'is-wrong' : ''}><dt><code>Math.floor(price * 100)</code></dt><dd><code>{floored}</code></dd></div>
              <div><dt>Parsed as text, no float</dt><dd><code>{exact}</code></dd></div>
            </dl>
          ) : <p className="probe__hint">Type a price with up to two decimals, like 0.29 or 4.35.</p>}
        </div>
        {valid && (
          <p className="probe__say">
            {floored !== exact
              ? <>A store that converts with <code>Math.floor</code> saves this as {formatFixed(floored, 2)}. The shopper loses a cent, every time.</>
              : <>This one survives <code>Math.floor</code>. Try 0.29, 1.15 or 4.35.</>}
          </p>
        )}
      </div>

      <div className="scan">
        {!scan ? (
          <button type="button" className="btn btn--sun" onClick={() => setScan(floorVictims())}>
            Test every price from $0.01 to $99.99
          </button>
        ) : (
          <>
            <p className="scan__big"><b>{scan.length.toLocaleString('en-US')}</b> of 9,999 prices lose a cent with <code>Math.floor(price * 100)</code>.</p>
            <p className="scan__sub">That is {((scan.length / 9999) * 100).toFixed(1)}% of every price a store could charge under $100, including $19.99.</p>
            <ul className="scan__chips" aria-label="The first forty of them">
              {scan.slice(0, 40).map((c) => <li key={c}>${formatFixed(c, 2)}</li>)}
              <li className="scan__more">+{scan.length - 40} more</li>
            </ul>
          </>
        )}
      </div>
    </Lab>
  );
}
