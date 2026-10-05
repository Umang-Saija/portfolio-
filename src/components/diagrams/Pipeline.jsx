import { useLayoutEffect, useRef, useState } from 'react';
import { Tick } from '../Icons';

function relPos(el, container) {
  let x = 0;
  let y = 0;
  let n = el;
  while (n && n !== container) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent;
  }
  return { x, y };
}

/**
 * A chain of nodes joined by a curve that is traced as the case scrolls.
 * Progress is a single CSS variable (--p, written on .dgm); a "test run" packet
 * rides the curve with CSS motion-path, so there is no per-frame JS here.
 * `dir` is 'v' (nodes stacked) or 'h' (nodes in a row).
 */
export default function Pipeline({ d, checks, dir = 'v' }) {
  const body = useRef(null);
  const [path, setPath] = useState('');
  const [hot, setHot] = useState(-1);
  const n = d.nodes.length;

  useLayoutEffect(() => {
    const el = body.current;
    const build = () => {
      const dots = [...el.querySelectorAll('.node__dot')];
      if (!dots.length) return;
      const pts = dots.map((dot) => {
        const p = relPos(dot, el);
        return { x: p.x + dot.offsetWidth / 2, y: p.y + dot.offsetHeight / 2 };
      });
      let s = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        if (dir === 'h') {
          const dx = (b.x - a.x) / 2;
          s += ` C${(a.x + dx).toFixed(1)} ${a.y.toFixed(1)} ${(b.x - dx).toFixed(1)} ${b.y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        } else {
          const dy = (b.y - a.y) / 2;
          s += ` C${a.x.toFixed(1)} ${(a.y + dy).toFixed(1)} ${b.x.toFixed(1)} ${(b.y - dy).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        }
      }
      setPath(s);
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    document.fonts?.ready.then(build);
    return () => ro.disconnect();
  }, [dir]);

  return (
    <div className="dgm pipe" data-dir={dir} style={{ '--n': n }}>
      <p className="dgm__title">{d.title}</p>
      <div ref={body} className="pipe__body">
        <svg className="pipe__svg" aria-hidden="true" focusable="false">
          <path className="pipe__rail" d={path} />
          <path className="pipe__trace" d={path} pathLength="1" />
        </svg>
        {path && <i className="pipe__packet" style={{ offsetPath: `path("${path}")` }} aria-hidden="true" />}
        <ol className="pipe__nodes">
          {d.nodes.map((nd, i) => (
            <li
              key={nd.label}
              className="node"
              style={{ '--i': i }}
              tabIndex={0}
              onPointerEnter={() => setHot(i)}
              onPointerLeave={() => setHot(-1)}
              onFocus={() => setHot(i)}
              onBlur={() => setHot(-1)}
            >
              <span className="node__dot"><Tick /></span>
              <div className="node__text">
                <b className="node__label">{nd.label}</b>
                <span key={checks || hot === i ? 'c' : 's'} className={`node__sub ${checks || hot === i ? 'is-check' : ''}`}>{checks || hot === i ? nd.check : nd.sub}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
