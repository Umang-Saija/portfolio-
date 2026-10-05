import { useState } from 'react';
import { skillGroups, missions } from '../data/content';

/**
 * Toolkit as a briefing board, not a list. Pick a mission and the skills it actually pulls in light up across
 * the whole wall; the rest recede. The plan under it is the order I would work in. Every skill is from the résumé.
 */
export default function Toolkit() {
  const [mid, setMid] = useState('money');
  const m = missions.find((x) => x.id === mid);
  const total = skillGroups.reduce((n, g) => n + g.items.length, 0);
  const lit = new Set(m.skills);
  const count = skillGroups.reduce((n, g) => n + g.items.filter((i) => lit.has(i)).length, 0);

  return (
    <section id="toolkit" className="sheet sheet--chalk toolkit" data-bg="SKILLS" data-tone="light" data-rail="toolkit" aria-labelledby="tk-h">
      <div className="inner">
        <div className="tk__head">
          <h2 id="tk-h" className="disp h2" data-stretch><span className="ln">Toolkit</span></h2>
          <p className="tk__note">Skills mean little in a list. Pick a job and see what I reach for, and in what order.</p>
        </div>

        <div className="tk">
          <div className="tk__side">
            <div role="tablist" aria-label="Pick a mission" className="tk__tabs">
              {missions.map((x) => (
                <button
                  key={x.id} type="button" role="tab" id={`tab-${x.id}`} aria-selected={x.id === mid} aria-controls="tk-panel"
                  className="tk__tab" onClick={() => setMid(x.id)}
                >
                  <span>{x.area}</span>
                  {x.label}
                </button>
              ))}
            </div>
            <div className="tk__plan" key={mid}>
              <p className="tk__count"><b>{count}</b> of {total} skills in play</p>
              <ol>{m.plan.map((p) => <li key={p}>{p}</li>)}</ol>
            </div>
          </div>

          <div id="tk-panel" role="tabpanel" aria-labelledby={`tab-${mid}`} className="tk__wall">
            {skillGroups.map((g) => (
              <div key={g.name} className="tk__grp">
                <h3>{g.name}</h3>
                <ul>
                  {g.items.map((it, i) => (
                    <li key={it} className="tk__chip" data-on={lit.has(it)} style={{ '--i': i }}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
