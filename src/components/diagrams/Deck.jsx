import { Tick } from '../Icons';

/** A deck of cards that fans out into a readable list as the case scrolls. */
export default function Deck({ d, mode }) {
  const n = d.nodes.length;
  return (
    <div className="dgm deck" data-mode={mode} style={{ '--n': n }}>
      <p className="dgm__title label">{d.title}</p>
      <ol className="deck__cards">
        {d.nodes.map((nd, i) => (
          <li key={nd.label} className="card" style={{ '--i': i }}>
            <span className="card__no mono">0{i + 1}</span>
            <b className="card__label">{nd.label}</b>
            {mode === 'surface' ? (
              <span className="card__sub">{nd.sub}</span>
            ) : (
              <code className="card__check">{nd.check}</code>
            )}
            <span className="card__tick"><Tick /></span>
          </li>
        ))}
      </ol>
    </div>
  );
}
