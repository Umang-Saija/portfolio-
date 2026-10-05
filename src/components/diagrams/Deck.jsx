import { useState } from 'react';
import { Tick } from '../Icons';

/** A pile of cards that fans out into a readable list as the case scrolls. */
export default function Deck({ d, checks }) {
  const n = d.nodes.length;
  const [hot, setHot] = useState(-1);
  return (
    <div className="dgm deck" style={{ '--n': n }}>
      <p className="dgm__title">{d.title}</p>
      <ol className="deck__cards">
        {d.nodes.map((nd, i) => (
          <li
            key={nd.label}
            className="card"
            style={{ '--i': i }}
            tabIndex={0}
            onPointerEnter={() => setHot(i)}
            onPointerLeave={() => setHot(-1)}
            onFocus={() => setHot(i)}
            onBlur={() => setHot(-1)}
          >
            <span className="card__no">0{i + 1}</span>
            <b className="card__label">{nd.label}</b>
            <span key={checks || hot === i ? 'c' : 's'} className={`card__sub ${checks || hot === i ? 'is-check' : ''}`}>{checks || hot === i ? nd.check : nd.sub}</span>
            <span className="card__tick"><Tick /></span>
          </li>
        ))}
      </ol>
    </div>
  );
}
