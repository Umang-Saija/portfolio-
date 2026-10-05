import { useEffect, useRef, useState } from 'react';
import { bugs, useBugs, TOTAL_BUGS } from '../lib/bugs';
import { profile } from '../data/content';
import { asset } from '../lib/asset';
import { ArrowUpRight, Bug, Tick } from './Icons';

const fmt = (n) => `${n < 0 ? '−' : ''}$${Math.abs(n).toFixed(2)}`;
const SHIRT = 48;
const TOTE = 22;
const SHIPPING = 5;
const TAX_RATE = 0.08;

/** What each planted defect is, written the way a good bug report reads. */
const BUGS = {
  total: {
    sev: 'Major', title: 'Order total is $1 short',
    expected: 'Total = subtotal + shipping + tax',
    actual: (c) => `${fmt(c.shown)} shown, ${fmt(c.sum)} expected`,
    why: 'A wrong total is a refund, a chargeback or a lost customer.',
  },
  qty: {
    sev: 'Major', title: 'Quantity accepts 0 and below',
    expected: 'Minimum quantity is 1',
    actual: () => 'Stepper keeps going to 0, −1 … and checkout stays enabled',
    why: 'A negative line can refund money the shop never took.',
  },
  currency: {
    sev: 'Major', title: 'Shipping priced in €, store is in $',
    expected: 'One currency across the whole order',
    actual: () => 'Shipping row shows €5.00 beside $ amounts',
    why: 'Mixed currencies mean someone is charged the wrong amount.',
  },
  expiry: {
    sev: 'Critical', title: 'Card expiry 13/25 passes validation',
    expected: 'Rejected: the month must be 01–12',
    actual: () => 'Field shows a green tick',
    why: 'An invalid card that passes here fails at the payment provider, in front of the customer.',
  },
  contrast: {
    sev: 'Minor', title: '“Apply” button text is unreadable',
    expected: 'Text contrast of at least 4.5:1 (WCAG AA)',
    actual: () => 'Pale grey on pale grey, roughly 1.5:1',
    why: 'Nobody reads a discount code button on a bright phone outdoors.',
  },
};

/** Click-through verdicts for the things that are *not* bugs. A tester has to know both. */
const FINE = {
  shirt: () => 'Linen shirt, $48.00. Matches the product page. Fine.',
  subtotal: (c) => `Subtotal: ${c.qty} × $48.00 + $22.00 = ${fmt(c.sub)}. Adds up.`,
  tax: (c) => `Tax: 8% of ${fmt(c.sub)} = ${fmt(c.tax)}. Correct.`,
  email: () => 'Valid format, and it is the right field. Fine.',
  card: () => '4242 4242 4242 4242 is the standard test card number. Accepted correctly.',
  pay: () => 'The button works. Now ask what it is willing to let through.',
};

/** Basket maths for a given quantity. `shown` carries the planted total bug: always a dollar short. */
function totals(qty) {
  const sub = qty * SHIRT + TOTE;
  const tax = Math.round(sub * TAX_RATE * 100) / 100;
  const sum = Math.round((sub + SHIPPING + tax) * 100) / 100;
  return { qty, sub, tax, sum, shown: Math.round((sum - 1) * 100) / 100 };
}
const BASELINE = totals(1); // tickets describe the bug on the default basket, however the stepper has been pushed since

const ORDER = ['total', 'currency', 'expiry', 'contrast', 'qty'];
const HINTS = {
  total: 'Do the arithmetic on the summary.',
  currency: 'Read every currency symbol.',
  expiry: 'Read the payment fields like a bank would.',
  contrast: 'Squint at the discount row.',
  qty: 'Press − on the quantity. Keep going.',
};

function Spot({ id, className = '', children, onInspect, pin, hint, label }) {
  return (
    <button
      type="button"
      className={`spot ${className}`}
      data-found={pin ? 'true' : undefined}
      data-pin={pin || undefined}
      data-hint={hint ? 'true' : undefined}
      aria-label={label}
      onClick={() => onInspect(id)}
    >
      {children}
    </button>
  );
}

export default function BugHunt() {
  const found = useBugs();
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState({ tone: 'info', text: 'Click anything that looks wrong. Poke the things you would poke.' });
  const [hint, setHint] = useState(null);
  const hintTimer = useRef(0);
  useEffect(() => () => clearTimeout(hintTimer.current), []);

  const calc = totals(qty);
  const { sub, tax, shown } = calc;
  const pinOf = (id) => { const i = found.indexOf(id); return i >= 0 ? String(i + 1) : null; };
  const done = found.length >= TOTAL_BUGS;

  const inspect = (id) => {
    if (BUGS[id]) {
      const already = pinOf(id);
      if (already) { setMsg({ tone: 'info', text: `Already logged as BUG-0${already}.` }); return; }
      if (id === 'qty' && qty >= 1) { setMsg({ tone: 'info', text: `Quantity ${qty} looks fine. What happens if you press −?` }); return; }
      bugs.add(id);
      setMsg({ tone: 'bug', text: `BUG-0${found.length + 1} logged: ${BUGS[id].title}.` });
      return;
    }
    setMsg({ tone: 'ok', text: FINE[id]?.(calc) ?? 'Looks fine.' });
  };

  const showHint = () => {
    const next = ORDER.find((id) => !found.includes(id));
    if (!next) return;
    setHint(next);
    setMsg({ tone: 'info', text: `Hint: ${HINTS[next]}` });
    clearTimeout(hintTimer.current);
    hintTimer.current = setTimeout(() => setHint(null), 3200);
  };

  const reset = () => { bugs.reset(); setQty(1); setHint(null); setMsg({ tone: 'info', text: 'Fresh build. Five defects are back in. Find them again.' }); };

  const sp = (id, extra = {}) => ({ id, pin: pinOf(id), hint: hint === id, onInspect: inspect, ...extra });

  return (
    <div className="hunt">
      <div className="mock" role="group" aria-label="A made-up checkout page with five planted defects. Click what looks wrong.">
        <div className="mock__bar" aria-hidden="true">
          <i /><i /><i />
          <span className="mock__url">demo-store.test/checkout</span>
        </div>

        <div className="mock__body">
          <div className="mock__main">
            <p className="mock__brand">Parcel &amp; Co.</p>

            <section className="mock__sec">
              <h4>Your bag</h4>
              <div className="line">
                <span className="line__img" aria-hidden="true" style={{ '--c': '#d9e2ff' }} />
                <Spot {...sp('shirt', { label: 'Linen shirt, $48.00' })} className="line__name">
                  <b>Linen shirt</b><small>Sand · M</small>
                </Spot>
                <div className="stepper">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(-3, q - 1))}>−</button>
                  <Spot {...sp('qty', { label: `Quantity ${qty}` })} className="stepper__v">{qty}</Spot>
                  <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
                </div>
                <span className="line__price">{fmt(qty * SHIRT)}</span>
              </div>
              <div className="line">
                <span className="line__img" aria-hidden="true" style={{ '--c': '#ffe3b8' }} />
                <span className="line__name"><b>Canvas tote</b><small>Natural</small></span>
                <span className="stepper stepper--static" aria-label="Quantity 1">1</span>
                <span className="line__price">{fmt(TOTE)}</span>
              </div>
            </section>

            <section className="mock__sec">
              <h4>Discount</h4>
              <div className="promo">
                <span className="field field--ghost" aria-hidden="true">Enter code</span>
                <Spot {...sp('contrast', { label: 'Apply discount code' })} className="promo__btn">Apply</Spot>
              </div>
            </section>

            <section className="mock__sec">
              <h4>Payment</h4>
              <Spot {...sp('email', { label: 'Email field' })} className="field">sam@example.com</Spot>
              <Spot {...sp('card', { label: 'Card number field' })} className="field">4242 4242 4242 4242</Spot>
              <div className="pair">
                <Spot {...sp('expiry', { label: 'Card expiry field, 13 slash 25' })} className="field field--ok">
                  <span>13 / 25</span><Tick />
                </Spot>
                <span className="field field--ghost" aria-hidden="true">CVC</span>
              </div>
            </section>
          </div>

          <aside className="mock__sum" aria-label="Order summary">
            <h4>Summary</h4>
            <Spot {...sp('subtotal', { label: 'Subtotal' })} className="srow"><span>Subtotal</span><b>{fmt(sub)}</b></Spot>
            <Spot {...sp('currency', { label: 'Shipping, €5.00' })} className="srow"><span>Shipping</span><b>€{SHIPPING.toFixed(2)}</b></Spot>
            <Spot {...sp('tax', { label: 'Tax' })} className="srow"><span>Tax (8%)</span><b>{fmt(tax)}</b></Spot>
            <Spot {...sp('total', { label: `Order total ${fmt(shown)}` })} className="srow srow--total"><span>Total</span><b>{fmt(shown)}</b></Spot>
            <Spot {...sp('pay', { label: 'Pay now button' })} className="pay">Pay now</Spot>
          </aside>
        </div>

        <p className={`mock__say mock__say--${msg.tone}`} role="status" aria-live="polite">{msg.text}</p>
      </div>

      <aside className="log" aria-label="Bug tracker">
        <header className="log__head">
          <h4><Bug /> Bug tracker</h4>
          <p className="log__n"><b>{found.length}</b> / {TOTAL_BUGS}</p>
        </header>
        <ol className="meter" aria-hidden="true">
          {Array.from({ length: TOTAL_BUGS }, (_, i) => <li key={i} data-on={i < found.length} />)}
        </ol>

        {found.length === 0 && (
          <p className="log__empty">Nothing logged yet. The tracker fills in as you find things, written the way I write them: expected vs actual, with severity.</p>
        )}

        <ol className="tickets">
          {found.map((id, i) => {
            const b = BUGS[id];
            return (
              <li key={id} className="tkt">
                <p className="tkt__top">
                  <span className="tkt__id">BUG-0{i + 1}</span>
                  <span className={`sev sev--${b.sev.toLowerCase()}`}>{b.sev}</span>
                </p>
                <h5 className="tkt__title">{b.title}</h5>
                <dl className="tkt__dl">
                  <dt>Expected</dt><dd>{b.expected}</dd>
                  <dt>Actual</dt><dd>{b.actual(BASELINE)}</dd>
                </dl>
                <p className="tkt__why">{b.why}</p>
              </li>
            );
          })}
        </ol>

        {done && (
          <div className="reward">
            <p className="reward__h">All five. That’s the job.</p>
            <p>Expected versus actual, a severity, the reason it matters. Same habit on Commerce Cloud, Data Cloud and Agentforce.</p>
            <div className="reward__cta">
              <a className="btn btn--sun" href={profile.calendly} target="_blank" rel="noopener noreferrer">Book a call <ArrowUpRight /></a>
              <a className="btn btn--line" href={asset(profile.resume)} target="_blank" rel="noopener noreferrer">Résumé <ArrowUpRight /></a>
            </div>
          </div>
        )}

        <div className="log__actions">
          {!done && <button type="button" className="mini" onClick={showHint}>Hint</button>}
          {found.length > 0 && <button type="button" className="mini" onClick={reset}>Start over</button>}
        </div>
      </aside>
    </div>
  );
}
