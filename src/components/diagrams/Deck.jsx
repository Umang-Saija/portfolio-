import { Tick } from '../Icons';

/** A pile of cards that fans out into a readable list as the case scrolls. */
export default function Deck({ d, checks }) {
  const n = d.nodes.length;
  return (
    <div className="dgm deck" style={{ '--n': n }}>
      <p className="dgm__title">{d.title}</p>
      <ol className="deck__cards">
        {d.nodes.map((nd, i) => (
          <li key={nd.label} className="card" style={{ '--i': i }}>
            <span className="card__no">0{i + 1}</span>
            <b className="card__label">{nd.label}</b>
            <span key={checks ? 'c' : 's'} className={`card__sub ${checks ? 'is-check' : ''}`}>{checks ? nd.check : nd.sub}</span>
            <span className="card__tick"><Tick /></span>
          </li>
        ))}
      </ol>
    </div>
  );
}
