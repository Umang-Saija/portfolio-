import { Fragment } from 'react';
import { Tick } from '../Icons';

/** A browser × device grid that is ticked off as the case scrolls. */
export default function Matrix({ d, checks }) {
  const { rows, cols } = d;
  const N = rows.length * cols.length;
  return (
    <div className="dgm mx" style={{ '--n': N, '--cols': cols.length }}>
      <p className="dgm__title">{d.title}</p>
      <p className="sr-only">
        Cross-browser and device validation across {rows.join(', ')} on {cols.join(', ').toLowerCase()}.
      </p>
      <div className="mx__grid" aria-hidden="true">
        <span className="mx__corner">{checks ? d.check : ''}</span>
        {cols.map((c) => <span key={c} className="mx__col">{c}</span>)}
        {rows.map((r, ri) => (
          <Fragment key={r}>
            <span className="mx__row">{r}</span>
            {cols.map((c, ci) => (
              <span key={c} className="mx__cell" style={{ '--i': ri * cols.length + ci }}>
                <i className="mx__ok"><Tick /></i>
                <b>Pass</b>
                {checks && <em>{r.slice(0, 2).toLowerCase()}×{c.slice(0, 1).toLowerCase()}</em>}
              </span>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
