import { useEffect, useState } from 'react';
import { Lab } from './ui';
import { CASES, toCSV } from '../kit';

const KEY = 'blog:cent:kit';

function load() {
  try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { return new Set(); }
}

/** The test kit. Ticks are a per-reader convenience kept in localStorage; the page works the same without it. */
export default function TestKit() {
  const [done, setDone] = useState(load);
  const [msg, setMsg] = useState('');
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* private mode */ } }, [done]);

  const toggle = (id) => setDone((d) => { const n = new Set(d); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  const copy = async () => {
    try { await navigator.clipboard.writeText(toCSV()); setMsg('Copied. Paste into a sheet, or import into JIRA or Zephyr.'); }
    catch { setMsg('Your browser blocked the clipboard. Use Download instead.'); }
    setTimeout(() => setMsg(''), 3200);
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob(['\ufeff', toCSV()], { type: 'text/csv;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'money-test-kit.csv' });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <Lab title="The money test kit" tone="paper" className="kit">
      <div className="kit__bar">
        <p className="kit__count" aria-live="polite"><b className="num">{done.size}</b>/{CASES.length} run on my store</p>
        <div className="kit__actions">
          <button type="button" className="btn btn--line" onClick={copy}>Copy as CSV</button>
          <button type="button" className="btn" onClick={download}>Download CSV</button>
        </div>
      </div>
      {msg && <p className="kit__msg" role="status">{msg}</p>}
      <ol className="kit__list">
        {CASES.map((c) => (
          <li key={c.id} className={`case ${done.has(c.id) ? 'is-done' : ''}`}>
            <label className="case__check">
              <input type="checkbox" checked={done.has(c.id)} onChange={() => toggle(c.id)} />
              <span className="sr-only">Mark {c.id} as run</span>
            </label>
            <div className="case__body">
              <p className="case__id"><b>{c.id}</b> {c.area}</p>
              <p className="case__data"><span>Given</span> {c.data}</p>
              <p className="case__expect"><span>Expect</span> {c.expect}</p>
            </div>
          </li>
        ))}
      </ol>
    </Lab>
  );
}
