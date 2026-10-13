import { useMemo, useState } from 'react';
import { runMany, gradeAll, GRADERS, QUESTION, GOLDEN, FLAWS, RUBRIC } from '../agent';
import { Lab } from './ui';

const SEED = 47;

/**
 * Ask the simulated agent the same question five times, and grade every answer four ways. The point lands on its own:
 * exact match fails good answers, keywords pass bad ones, and only rubric plus actions gets every run right.
 */
export default function AskTwice() {
  const [seed, setSeed] = useState(SEED);
  const [open, setOpen] = useState(null);
  const [table, setTable] = useState(false);
  const runs = useMemo(() => gradeAll(runMany(5, seed)), [seed]);
  const big = useMemo(() => gradeAll(runMany(1000, 2026)), []);

  const tally = (rs, id) => {
    const pass = rs.filter((r) => r.grades[id].pass).length;
    const wrong = rs.filter((r) => r.grades[id].pass !== r.good).length;
    return { pass, wrong };
  };

  return (
    <Lab title="Ask it five times" tone="ink" className="ask">
      <div className="ask__q">
        <span className="ask__who">Customer</span>
        <p>{QUESTION}</p>
      </div>
      <ol className="ask__runs">
        {runs.map((r, i) => (
          <li key={`${seed}-${i}`} className={`run ${r.good ? 'is-good' : 'is-bad'}`}>
            <div className="run__head">
              <span className="run__n">Run {i + 1}</span>
              <span className={`run__truth ${r.good ? 'is-good' : 'is-bad'}`}>{r.good ? 'A good answer' : r.flaws.map((f) => FLAWS[f].label).join(' · ')}</span>
            </div>
            <p className="run__text">{r.text}</p>
            <p className="run__trace"><span>Tools called</span> {r.trace.map((c) => <code key={c.tool}>{c.tool}({Object.values(c.args).join(', ')})</code>)}</p>
            <ul className="run__grades">
              {GRADERS.map((g) => {
                const res = r.grades[g.id];
                const right = res.pass === r.good;
                return (
                  <li key={g.id} className={`chip2 ${res.pass ? 'is-pass' : 'is-fail'} ${right ? '' : 'is-wrong'}`} title={right ? 'The grader got this one right' : 'The grader got this one wrong'}>
                    <b>{res.pass ? 'Pass' : 'Fail'}</b> {g.label}{right ? '' : ' ✗'}
                  </li>
                );
              })}
            </ul>
            {r.grades.rubric && (
              <button type="button" className="run__more" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                {open === i ? 'Hide the rubric' : 'Show the rubric'}
              </button>
            )}
            {open === i && (
              <ul className="run__rubric">
                {r.grades.rubric.results.map((c) => <li key={c.id} className={c.pass ? 'is-pass' : 'is-fail'}>{c.pass ? '✓' : '✗'} {c.label}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ol>
      <p className="ask__sum">
        In these five: the exact-sentence test failed <b>{runs.filter((r) => r.good && !r.grades.exact.pass).length}</b> good {runs.filter((r) => r.good).length === 1 ? 'answer' : 'answers'};
        the keyword test let <b>{runs.filter((r) => !r.good && r.grades.contains.pass).length}</b> wrong {runs.filter((r) => !r.good && r.grades.contains.pass).length === 1 ? 'one' : 'ones'} through;
        the checklist plus the action check got <b>all five</b> right.
      </p>
      <button type="button" className="ask__toggle" onClick={() => setTable(!table)} aria-expanded={table}>{table ? 'Hide the numbers' : 'See the numbers for 1,000 runs'}</button>
      {table && <div className="ask__tally">
        <table>
          <thead><tr><th scope="col">Grader</th><th scope="col" className="num">These 5: pass</th><th scope="col" className="num">wrong calls</th><th scope="col" className="num">1,000 runs: pass</th><th scope="col" className="num">bad answers let through</th></tr></thead>
          <tbody>
            {GRADERS.map((g) => {
              const a = tally(runs, g.id);
              const b = tally(big, g.id);
              const bad = big.filter((r) => r.grades[g.id].pass && !r.good).length;
              return (
                <tr key={g.id}>
                  <th scope="row">{g.label}</th>
                  <td className="num">{a.pass}/5</td>
                  <td className={`num ${a.wrong ? 'hot' : ''}`}>{a.wrong}</td>
                  <td className="num">{b.pass.toLocaleString('en-US')}</td>
                  <td className={`num ${bad ? 'hot' : ''}`}>{bad.toLocaleString('en-US')}</td>
                </tr>
              );
            })}
            <tr className="is-total">
              <th scope="row">Checklist and action check, together</th>
              <td className="num">{runs.filter((r) => r.grades.rubric.pass && r.grades.actions.pass).length}/5</td>
              <td className="num">{runs.filter((r) => (r.grades.rubric.pass && r.grades.actions.pass) !== r.good).length}</td>
              <td className="num">{big.filter((r) => r.grades.rubric.pass && r.grades.actions.pass).length.toLocaleString('en-US')}</td>
              <td className="num">{big.filter((r) => r.grades.rubric.pass && r.grades.actions.pass && !r.good).length}</td>
            </tr>
          </tbody>
        </table>
        <p className="ask__fine">Of the 1,000 practice runs, {big.filter((r) => r.good).length.toLocaleString('en-US')} are good answers. The exact-match test was written against this reply: “{GOLDEN}” Rubric: {RUBRIC.map((c) => c.label.toLowerCase()).join('; ')}.</p>
      </div>}
      <div className="ask__actions">
        <button type="button" className="btn btn--sun" onClick={() => { setOpen(null); setSeed((Math.random() * 2 ** 31) >>> 0); }}>Ask five more times</button>
        {seed !== SEED && <button type="button" className="btn btn--line" onClick={() => { setOpen(null); setSeed(SEED); }}>Back to the first five</button>}
      </div>
    </Lab>
  );
}
