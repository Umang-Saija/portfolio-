import { skillGroups } from '../data/content';

/** The résumé's skills section, set as a spec sheet. Rows invert on hover/focus. */
export default function Toolkit() {
  return (
    <section id="toolkit" className="sheet sheet--chalk toolkit" data-tone="light" data-rail="toolkit" aria-labelledby="tk-h">
      <div className="tk__head inner">
        <h2 id="tk-h" className="disp h2" data-stretch>
          <span className="ln">Toolkit</span>
        </h2>
        <p className="tk__note">Platforms, tools, techniques and the way of working, straight from the résumé.</p>
      </div>
      <dl className="specs">
        {skillGroups.map((g) => (
          <div key={g.name} className="spec" tabIndex={0}>
            <dt className="spec__name">{g.name}</dt>
            <dd className="spec__items">
              {g.items.map((it, i) => <span key={it} className="spec__it" style={{ '--i': i }}>{it}</span>)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
