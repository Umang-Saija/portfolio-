import { useId, useState } from 'react';
import { toMinor, formatFixed } from '../money';

/** A widget panel: a heading, the instrument, and a one-line reading of what it shows. */
export function Lab({ title, children, tone = 'ink', className = '' }) {
  return (
    <div className={`lab lab--${tone} ${className}`}>
      <h3 className="lab__title">{title}</h3>
      {children}
    </div>
  );
}

/** Pass/fail stamp in the site's test-report language. */
export function Verdict({ ok, children }) {
  return (
    <p className={`verdict ${ok ? 'is-pass' : 'is-fail'}`} role="status">
      <b>{ok ? 'Pass' : 'Fail'}</b> <span>{children}</span>
    </p>
  );
}

/** A segmented control (radio group) that works with arrow keys like any radio group. */
export function Segments({ label, value, options, onChange, small }) {
  const name = useId();
  return (
    <fieldset className={`seg ${small ? 'seg--sm' : ''}`}>
      <legend className="sr-only">{label}</legend>
      {options.map((o) => (
        <label key={o.id} className={`seg__opt ${value === o.id ? 'is-on' : ''}`}>
          <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
          <span>{o.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

/**
 * A money field. Holds the text the reader typed and reports minor units upwards only when it parses,
 * so a half-typed "19." never becomes 19 dollars.
 */
export function PriceInput({ label, minor, exp = 2, symbol = '$', onChange }) {
  const [text, setText] = useState(() => formatFixed(minor, exp));
  const [bad, setBad] = useState(false);
  const id = useId();
  return (
    <span className={`price ${bad ? 'is-bad' : ''}`}>
      <label className="sr-only" htmlFor={id}>{label}</label>
      <span className="price__sym" aria-hidden="true">{symbol}</span>
      <input
        id={id}
        className="price__in"
        inputMode="decimal"
        autoComplete="off"
        spellCheck="false"
        value={text}
        aria-invalid={bad}
        onChange={(e) => {
          const t = e.target.value.replace(/[^\d.]/g, '');
          setText(t);
          const m = toMinor(t, exp);
          const ok = m !== null && m > 0 && m < 10_000_000;
          setBad(!ok);
          if (ok) onChange(m);
        }}
        onBlur={() => { setText(formatFixed(minor, exp)); setBad(false); }}
      />
    </span>
  );
}

export const sum = (xs) => xs.reduce((a, b) => a + b, 0);

export const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
