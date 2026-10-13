import { useState } from 'react';
import { taxBoth, money, roundRat } from '../money';
import { Lab, PriceInput, Segments, Verdict, sum } from './ui';

// Combined sales-tax rates, in thousandths of a percent. Examples to exercise the maths, not tax advice.
const RATES = [
  { id: 8875, label: '8.875%', place: 'New York City' },
  { id: 10250, label: '10.25%', place: 'Chicago' },
  { id: 7250, label: '7.25%', place: 'California, state base rate' },
];
const ITEMS = ['Socks', 'Card', 'Candle'];

/** Sales tax rounded on every line, or once on the invoice: same cart, same rate, different totals. */
export default function TaxToggle() {
  const [prices, setPrices] = useState([1999, 499, 749]);
  const [rate, setRate] = useState(8875);
  const t = taxBoth(prices, rate);
  const d = t.perLine - t.perInvoice;
  const subtotal = sum(prices);
  const set = (i) => (m) => setPrices((ps) => ps.map((p, k) => (k === i ? m : p)));
  const exactInvoice = (subtotal * rate) / 10000000; // in dollars, unrounded, for display

  return (
    <Lab title="Tax: per line or per invoice?" tone="sun" className="tax">
      <div className="lab__controls">
        <Segments label="Tax rate" value={rate} options={RATES.map((r) => ({ id: r.id, label: r.label }))} onChange={setRate} small />
        <span className="tax__place">{RATES.find((r) => r.id === rate).place}</span>
      </div>
      <div className="tax__cols">
        <table className="tax__t">
          <caption>Rounded on every line</caption>
          <tbody>
            {prices.map((p, i) => (
              <tr key={ITEMS[i]}>
                <th scope="row">{ITEMS[i]}</th>
                <td><PriceInput label={`${ITEMS[i]} price`} minor={p} onChange={set(i)} /></td>
                <td className="num">
                  {money(t.lines[i])}
                  <small>{(p * rate / 10000000).toFixed(4)}</small>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><th scope="row" colSpan={2}>Tax</th><td className="num"><b>{money(t.perLine)}</b></td></tr></tfoot>
        </table>
        <table className="tax__t">
          <caption>Rounded once, on the invoice</caption>
          <tbody>
            <tr><th scope="row">Subtotal</th><td className="num">{money(subtotal)}</td></tr>
            <tr><th scope="row">× {RATES.find((r) => r.id === rate).label}</th><td className="num"><small>{exactInvoice.toFixed(4)}</small></td></tr>
            <tr><th scope="row">Rounded</th><td className="num">{money(roundRat(subtotal * rate, 100000))}</td></tr>
          </tbody>
          <tfoot><tr><th scope="row">Tax</th><td className="num"><b>{money(t.perInvoice)}</b></td></tr></tfoot>
        </table>
      </div>
      {d === 0
        ? <Verdict ok>Both methods agree on this cart. Edit a price until they don’t; it rarely takes long.</Verdict>
        : <Verdict ok={false}>{money(Math.abs(d))} apart on a {money(subtotal)} cart. If the storefront rounds one way and the ERP or tax service the other, every one of these orders is a reconciliation ticket.</Verdict>}
    </Lab>
  );
}
