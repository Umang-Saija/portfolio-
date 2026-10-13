import { useState } from 'react';
import { allocate, money, CURRENCIES, STRATEGIES } from '../money';
import { Lab, Segments, Verdict, sum } from './ui';

// Prices and discounts per currency, in minor units. 10 off three lines of 12.50 is the classic thirds case.
const SETUP = {
  USD: { price: 1250, mixed: [1999, 2499, 999, 1499, 749, 3499, 599], off: 1000 },
  JPY: { price: 1250, mixed: [1980, 2480, 980, 1480, 740, 3480, 590], off: 1000 },
  KWD: { price: 12500, mixed: [19990, 24990, 9990, 14990, 7490, 34990, 5990], off: 10000 },
};
const CUR_OPTS = Object.values(CURRENCIES).map((c) => ({ id: c.code, label: c.code }));
const UNIT = { USD: ['cent', 'cents'], JPY: ['yen', 'yen'], KWD: ['fils', 'fils'] };
const NOTE = {
  USD: 'The dollar has two decimals: 1 dollar is 100 cents.',
  JPY: 'The yen has no minor unit, so the leftover is a whole yen.',
  KWD: 'The dinar has three decimals: 1 dinar is 1,000 fils.',
};

/** Split an order discount across lines with three real-world strategies, then refund every line. */
export default function SplitLab() {
  const [code, setCode] = useState('USD');
  const [count, setCount] = useState(3);
  const [mixed, setMixed] = useState(false);
  const [strategy, setStrategy] = useState('round-each');
  const [refund, setRefund] = useState(null);
  const cur = CURRENCIES[code];
  const s = SETUP[code];
  const prices = mixed ? s.mixed.slice(0, count) : Array(count).fill(s.price);
  const subtotal = sum(prices);
  const { parts, exact } = allocate(s.off, prices, strategy);
  const allocated = sum(parts);
  const d = allocated - s.off;
  const [one, many] = UNIT[code];
  const top = Math.max(...exact);
  const reset = (fn) => (v) => { fn(v); setRefund(null); };

  // Refund every line on its own, against what was actually charged for the order.
  const runRefund = () => {
    const charged = subtotal - s.off;
    let left = charged;
    const steps = prices.map((p, i) => {
      const amt = p - parts[i];
      const before = left;
      const ok = amt <= left;
      if (ok) left -= amt;
      return { i, amt, ok, before, left };
    });
    setRefund({ charged, steps, left });
  };


  return (
    <Lab title={`${money(s.off, cur)} off, split ${count} ways`} tone="moss" className="split">
      <div className="lab__controls split__controls">
        <Segments label="Currency" value={code} options={CUR_OPTS} onChange={reset(setCode)} small />
        <div className="stepper" role="group" aria-label="Number of lines">
          <button type="button" onClick={() => reset(setCount)(Math.max(2, count - 1))} aria-label="One line fewer" disabled={count <= 2}>−</button>
          <span className="stepper__v" aria-live="polite">{count} lines</span>
          <button type="button" onClick={() => reset(setCount)(Math.min(7, count + 1))} aria-label="One line more" disabled={count >= 7}>+</button>
        </div>
        <label className="toggle">
          <input type="checkbox" checked={mixed} onChange={(e) => reset(setMixed)(e.target.checked)} />
          <span>Mixed prices</span>
        </label>
      </div>
      <Segments label="Strategy" value={strategy} options={STRATEGIES} onChange={reset(setStrategy)} />
      <p className="split__note">{STRATEGIES.find((x) => x.id === strategy).note}</p>

      <ol className="split__lines">
        {prices.map((p, i) => {
          const moved = parts[i] - exact[i];
          return (
            <li key={i} className="split__line">
              <span className="split__name">Line {i + 1} <small>{money(p, cur)}</small></span>
              <span className="split__bar" aria-hidden="true"><i style={{ width: `${(exact[i] / top) * 100}%` }} /></span>
              <span className="split__exact" title="The exact share">{exact[i].toFixed(3)}</span>
              <span className="split__part num">−{money(parts[i], cur)}</span>
              <span className={`split__move ${Math.abs(moved) > 0.5 ? 'is-big' : ''}`}>{moved >= 0 ? '+' : '−'}{Math.abs(moved).toFixed(2)} {many}</span>
            </li>
          );
        })}
      </ol>

      <div className="split__sum">
        <span>Lines add up to <b className="num">−{money(allocated, cur)}</b></span>
        <span>The order says <b className="num">−{money(s.off, cur)}</b></span>
      </div>
      {d === 0
        ? <Verdict ok>The lines add up to the discount exactly.</Verdict>
        : <Verdict ok={false}>{Math.abs(d)} {Math.abs(d) > 1 ? many : one} {d < 0 ? 'vanished' : 'appeared from nowhere'}. The lines {d < 0 ? 'give away less' : 'give away more'} than the order did.</Verdict>}

      <div className="split__refund">
        <button type="button" className="btn btn--sun" onClick={runRefund}>Refund every line, one by one</button>
        {refund && (
          <div className="refund" role="status">
            <p className="refund__head">Charged for the order: <b className="num">{money(refund.charged, cur)}</b></p>
            <ol>
              {refund.steps.map((st) => (
                <li key={st.i} className={st.ok ? '' : 'is-fail'}>
                  Line {st.i + 1}: refund <b className="num">{money(st.amt, cur)}</b>
                  {st.ok ? <span> · left on the charge {money(st.left, cur)}</span> : <span> · <b>declined</b>, more than the {money(st.before, cur)} left on the charge</span>}
                </li>
              ))}
            </ol>
            {refund.steps.some((st) => !st.ok)
              ? <p className="refund__say">Payment gateways refuse a refund larger than what is left on the charge. Somebody now refunds this order by hand.</p>
              : refund.left > 0
                ? <p className="refund__say">Every refund went through, and {money(refund.left, cur)} of the shopper’s money was never returned. Nobody will notice except the shopper, and their bank statement.</p>
                : <p className="refund__say">Every line refunded, and the charge is back to exactly {money(0, cur)}. This is the result you want to see in your test.</p>}
          </div>
        )}
      </div>
      <p className="split__foot">The grey figure on each line is its exact share, in {many}. {NOTE[code]}</p>
    </Lab>
  );
}
