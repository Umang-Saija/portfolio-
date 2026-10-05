import { useEffect, useRef, useState } from 'react';
import { registerInspectable } from '../lib/lens';

/**
 * Two stacked renderings of the same thing: the polished surface, and the
 * inspect layer a tester sees. The Inspect button wipes the second one in,
 * growing from the button. The inspect layer is purely decorative, so it is
 * aria-hidden and inert.
 */
export default function Inspectable({
  as: Tag = 'div',
  className = '',
  surface,
  inspect,
  onFrame,
  toggleLabel = 'Inspect',
  toggleClass = '',
  ...rest
}) {
  const el = useRef(null);
  const layer = useRef(null);
  const handle = useRef(null);
  const frameRef = useRef(onFrame);
  const [pinned, setPinned] = useState(false);
  frameRef.current = onFrame;

  useEffect(() => {
    layer.current.setAttribute('inert', '');
    handle.current = registerInspectable(el.current, layer.current, {
      onFrame: (f) => frameRef.current && frameRef.current(f),
    });
    return () => handle.current.unregister();
  }, []);

  const toggle = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    const r = el.current.getBoundingClientRect();
    const origin = { x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top };
    const next = !pinned;
    setPinned(next);
    handle.current.setPinned(next, origin);
  };

  return (
    <Tag ref={el} className={`insp ${pinned ? 'is-pinned' : ''} ${className}`} {...rest}>
      <div className="insp__surface">{surface}</div>
      <div ref={layer} className="insp__layer" aria-hidden="true">
        {inspect}
      </div>
      <button type="button" className={`insp__toggle ${toggleClass}`} aria-pressed={pinned} onClick={toggle}>
        <span className="insp__dot" aria-hidden="true" />
        {pinned ? 'Back to surface' : toggleLabel}
      </button>
    </Tag>
  );
}
