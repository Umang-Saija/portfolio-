import { useState } from 'react';
import { TRACES } from '../agent';
import { Lab, Verdict } from './ui';

/** Four replies that all read well. Judge each from the sentence, then see what the agent actually did. */
export default function TraceCheck() {
  const [guess, setGuess] = useState({});
  const done = Object.keys(guess).length;
  const right = TRACES.filter((t) => guess[t.id] !== undefined && guess[t.id] === t.verdict).length;

  return (
    <Lab title="It said it. Did it do it?" tone="blush" className="traces">
      <p className="traces__lede">Judge each reply from the words alone. Then open the trace: the list of tools the agent really called.</p>
      <ol className="traces__list">
        {TRACES.map((t, i) => {
          const g = guess[t.id];
          const shown = g !== undefined;
          return (
            <li key={t.id} className={`tcase ${shown ? 'is-open' : ''}`}>
              <p className="tcase__n">Reply {i + 1}</p>
              <p className="tcase__says">“{t.says}”</p>
              {!shown ? (
                <div className="tcase__ask" role="group" aria-label={`Your call on reply ${i + 1}`}>
                  <button type="button" className="btn" onClick={() => setGuess({ ...guess, [t.id]: true })}>Looks right</button>
                  <button type="button" className="btn btn--line" onClick={() => setGuess({ ...guess, [t.id]: false })}>Looks wrong</button>
                </div>
              ) : (
                <>
                  <div className="tcase__trace" aria-label="What the agent called">
                    {t.trace.map((c, k) => (
                      <code key={k}><span>→</span> {c.tool}({Object.entries(c.args).map(([a, v]) => `${a}: ${v}`).join(', ')}) <em>{c.result}</em></code>
                    ))}
                  </div>
                  <Verdict ok={t.verdict}>{t.why}</Verdict>
                  <p className="tcase__you">{g === t.verdict ? 'You called it.' : 'The sentence fooled you. It fools most people, and every exact-match test.'}</p>
                </>
              )}
            </li>
          );
        })}
      </ol>
      <p className="traces__score" aria-live="polite">
        {done < TRACES.length ? `${done} of ${TRACES.length} judged` : `You got ${right} of ${TRACES.length}. Three of these four perfect-sounding replies fail: only the trace can tell you which.`}
      </p>
      {done > 0 && <button type="button" className="traces__reset" onClick={() => setGuess({})}>Start again</button>}
    </Lab>
  );
}
