import { useState } from 'react';
import { percentOff, money } from '../money';
import { Lab, PriceInput, Segments, Verdict } from './ui';

const ITEMS = ['Linen tee', 'Canvas tote', 'Ceramic mug'];
const PCTS = [10, 15, 20, 25, 30].map((p) => ({ id: p, label: `${p}%` }));

/** The opening receipt: one discount, computed two correct-looking ways, disagreeing by a cent. */
export default function Receipt() {
  const [prices, setPrices] = useState([1999, 2499, 999]);
  const [pct, setPct] = useState(20);
  const r = percentOff(prices, pct);
  const d = r.linesSum - r.order;
  const set = (i) => (m) => setPrices((ps) => ps.map((p, k) => (k === i ? m : p)));

  return (
    <Lab title="One discount, two answers" tone="paper" className="receipt">
      <div className="receipt__paper">
        <p className="receipt__shop">Order #1042 · {pct}% off everything</p>
        <table className="receipt__t">
          <thead>
            <tr><th scope="col">Item</th><th scope="col">Price</th><th scope="col">{pct}% off this line</th></tr>
          </thead>
          <tbody>
            {prices.map((p, i) => (
              <tr key={ITEMS[i]}>
                <th scope="row">{ITEMS[i]}</th>
                <td><PriceInput label={`${ITEMS[i]} price`} minor={p} onChange={set(i)} /></td>
                <td className="num">−{money(r.lines[i])}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr><th scope="row">Subtotal</th><td className="num">{money(r.subtotal)}</td><td /></tr>
            <tr className={d ? 'is-off' : ''}>
              <th scope="row" colSpan={2}>Discount, line by line, added up <small>what the order lines (and the ERP) store</small></th>
              <td className="num">−{money(r.linesSum)}</td>
            </tr>
            <tr className={d ? 'is-off' : ''}>
              <th scope="row" colSpan={2}>Discount, on the order total <small>what the cart charged</small></th>
              <td className="num">−{money(r.order)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="lab__controls">
        <Segments label="Discount" value={pct} options={PCTS} onChange={setPct} small />
      </div>
      {d === 0
        ? <Verdict ok>Both ways agree on this order. Change a price or the discount and watch them split.</Verdict>
        : <Verdict ok={false}>The two totals differ by {money(Math.abs(d))}. Neither calculation is wrong on its own. They just round in different places.</Verdict>}
    </Lab>
  );
}
