import { Fragment } from 'react';

const FRAME = {
  desktop: { box: [4, 4, 40, 25, 3], bars: [[10, 10, 18], [10, 15, 28], [10, 20, 12]], base: 'M16 34h16M24 29v5' },
  tablet: { box: [11, 2, 26, 32, 4], bars: [[16, 9, 16], [16, 14, 12], [16, 19, 16]], base: '' },
  mobile: { box: [16, 2, 16, 32, 4], bars: [[20, 9, 8], [20, 14, 8], [20, 19, 6]], base: '' },
};

/** A tiny device that "renders" its screen as the case scrolls. */
const Device = ({ kind }) => {
  const f = FRAME[kind] || FRAME.desktop;
  const [x, y, w, h, r] = f.box;
  return (
    <svg className="mx__dev" viewBox="0 0 48 36" aria-hidden="true">
      <rect className="mx__scr" x={x + 2} y={y + 2} width={w - 4} height={h - 4} rx={Math.max(1, r - 2)} />
      {f.bars.map(([bx, by, bw], i) => <rect key={i} className="mx__bar" style={{ '--b': i }} x={bx} y={by} width={bw} height="2.2" rx="1.1" />)}
      <rect className="mx__frame" x={x} y={y} width={w} height={h} rx={r} />
      {f.base && <path className="mx__frame" d={f.base} />}
    </svg>
  );
};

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
                <Device kind={c.toLowerCase()} />
                <i className="mx__dot" />
                {checks && <em>{r.slice(0, 2).toLowerCase()}×{c.slice(0, 1).toLowerCase()}</em>}
              </span>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
