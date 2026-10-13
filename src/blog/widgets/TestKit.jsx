import { useEffect, useState } from 'react';
import { Lab } from './ui';
import { CASES, toCSV } from '../kit';

function load(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key) || '[]')); } catch { return new Set(); }
}

/**
 * A test kit: cases with data and expected results, ticks, and copy or download as CSV.
 * Ticks are a per-reader convenience kept in localStorage; the page works the same without it.
 */
export function Kit({ title, cases, toCSV, storageKey, file, counter, given = 'Given' }) {
  const [done, setDone] = useState(() => load(storageKey));
  const [msg, setMsg] = useState('');
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify([...done])); } catch { /* private mode */ } }, [done, storageKey]);

  const toggle = (id) => setDone((d) => { const n = new Set(d); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  const copy = async () => {
    try { await navigator.clipboard.writeText(toCSV()); setMsg('Copied. Paste into a sheet, or import into JIRA or Zephyr.'); }
    catch { setMsg('Your browser blocked the clipboard. Use Download instead.'); }
    setTimeout(() => setMsg(''), 3200);
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob(['\ufeff', toCSV()], { type: 'text/csv;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: file });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <Lab title={title} tone="paper" className="kit">
      <div className="kit__bar">
        <p className="kit__count" aria-live="polite"><b className="num">{done.size}</b>/{cases.length} {counter}</p>
        <div className="kit__actions">
          <button type="button" className="btn btn--line" onClick={copy}>Copy as CSV</button>
          <button type="button" className="btn" onClick={download}>Download CSV</button>
        </div>
      </div>
      {msg && <p className="kit__msg" role="status">{msg}</p>}
      <ol className="kit__list">
        {cases.map((c) => (
          <li key={c.id} className={`case ${done.has(c.id) ? 'is-done' : ''}`}>
            <label className="case__check">
              <input type="checkbox" checked={done.has(c.id)} onChange={() => toggle(c.id)} />
              <span className="sr-only">Mark {c.id} as run</span>
            </label>
            <div className="case__body">
              <p className="case__id"><b>{c.id}</b> {c.area}</p>
              <p className="case__data"><span>{given}</span> {c.data}</p>
              <p className="case__expect"><span>Expect</span> {c.expect}</p>
            </div>
          </li>
        ))}
      </ol>
    </Lab>
  );
}

export default function TestKit() {
  return <Kit title="The money test kit" cases={CASES} toCSV={toCSV} storageKey="blog:cent:kit" file="money-test-kit.csv" counter="run on my store" />;
}
