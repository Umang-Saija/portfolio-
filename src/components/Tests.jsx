import { useState } from 'react';
import { tests } from '../data/content';
import { useMedia } from '../lib/hooks';

/**
 * "What I test": the hero line unpacked. Three full-bleed rows; the open one floods with its colour.
 * Hover opens on a mouse, tap/Enter on anything else. Pure CSS motion (grid-rows + background-color).
 */
export default function Tests() {
  const [open, setOpen] = useState('money');
  const hover = useMedia('(hover: hover) and (pointer: fine)');

  return (
    <section id="tests" className="sheet sheet--chalk tests" data-tone="light" aria-labelledby="tests-h">
      <div className="tests__head">
        <h2 id="tests-h" className="disp h2" data-stretch>
          <span className="ln">What</span> <span className="ln">I test</span>
        </h2>
        <p className="tests__note">
          The line at the top, unpacked. Every system I work on does one of these three things, and each fails in its own way.
        </p>
      </div>

      <ul className="rows">
        {tests.map((t) => {
          const on = open === t.id;
          return (
            <li key={t.id} className={`row row--${t.colour}`} data-open={on}>
              <button
                type="button"
                className="row__head"
                aria-expanded={on}
                aria-controls={`row-${t.id}`}
                onClick={() => setOpen(t.id)}
                onMouseEnter={hover ? () => setOpen(t.id) : undefined}
              >
                <span className="row__word disp">{t.word}</span>
                <span className="row__plus" aria-hidden="true" />
              </button>
              <div id={`row-${t.id}`} className="row__panel" role="region" aria-label={`${t.word}: ${t.area}`}>
                <div className="row__panelin">
                  <div>
                    <p className="row__area">{t.area}</p>
                    <p className="row__body">{t.body}</p>
                  </div>
                  <ul className="tags">
                    {t.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
