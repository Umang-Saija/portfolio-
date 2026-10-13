import { useState } from 'react';
import { MODES, roundDecimal, parseDecimal } from '../money';
import { Lab, Segments } from './ui';

const PRESETS = ['2.5', '-2.5', '1.005', '2.675', '12.225', '0.125'];
const PLACES = [0, 1, 2, 3].map((n) => ({ id: n, label: `${n} dp` }));

/**
 * One number, every rounding rule. The exact columns are integer maths on the digits you typed; the last two rows
 * are what JavaScript's own float functions return, computed live.
 */
export default function RoundingDial() {
  const [value, setValue] = useState('2.675');
  const [places, setPlaces] = useState(2);
  const ok = parseDecimal(value) !== null;
  const n = Number(value);
  const exact = ok ? MODES.map((m) => ({ ...m, out: roundDecimal(value, places, m.id) })) : [];
  const distinct = new Set(exact.map((e) => e.out)).size;
  const f = 10 ** places;
  const js = ok
    ? [
        { label: `(${value}).toFixed(${places})`, out: n.toFixed(places) },
        { label: `Math.round(${value} * ${f}) / ${f}`, out: String(Math.round(n * f) / f) },
      ]
    : [];
  const fair = exact.find((e) => e.id === 'half-away')?.out;
  const norm = (s) => (s === undefined ? s : String(Number(s)));

  return (
    <Lab title="Same number, four rules" tone="cobalt" className="dial">
      <div className="dial__top">
        <label className="dial__label" htmlFor="dial-in">Round</label>
        <input id="dial-in" className="dial__in" inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value.replace(/[^\d.-]/g, '').slice(0, 12))} />
        <Segments label="Decimal places" value={places} options={PLACES} onChange={setPlaces} small />
      </div>
      <div className="dial__chips" role="group" aria-label="Try these">
        {PRESETS.map((p) => (
          <button key={p} type="button" className={`chip ${p === value ? 'is-on' : ''}`} onClick={() => setValue(p)}>{p}</button>
        ))}
      </div>
      {ok ? (
        <>
          <table className="dial__t">
            <thead><tr><th scope="col">Rule</th><th scope="col">Who uses it</th><th scope="col">Result</th></tr></thead>
            <tbody>
              {exact.map((e) => (
                <tr key={e.id}>
                  <th scope="row">{e.label}</th>
                  <td>{e.who}</td>
                  <td className="num"><b>{e.out}</b></td>
                </tr>
              ))}
              {js.map((j) => (
                <tr key={j.label} className={`is-js ${norm(j.out) !== norm(fair) ? 'is-wrong' : ''}`}>
                  <th scope="row"><code>{j.label}</code></th>
                  <td>JavaScript, on a float</td>
                  <td className="num"><b>{j.out}</b></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="dial__say">
            {distinct > 1
              ? `${distinct} different answers from four rules. If your cart, your payment gateway and your ERP each pick a different row, they disagree on this order.`
              : 'Every rule agrees here, because the value is not on a midpoint. The bugs live on the halves: try 2.5 or 12.225.'}
          </p>
        </>
      ) : <p className="dial__say">Type a number, like 2.675.</p>}
    </Lab>
  );
}
