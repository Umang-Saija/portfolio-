import { useEffect, useRef, useState } from 'react';
import { registerInspectable } from '../lib/lens';

/**
 * Two stacked renderings of the same thing: the polished surface, and the
 * inspect layer a tester sees. The lens (pointer) clips the second one in.
 * The inspect layer is purely decorative, so it is aria-hidden and inert.
 */
export default function Inspectable({
  as: Tag = 'div',
  className = '',
  surface,
  inspect,
  auto = false,
  autoRadius = 150,
  onFrame,
  toggle = false,
  toggleLabel = 'Inspect',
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
      auto,
      autoRadius,
      onFrame: (f) => frameRef.current && frameRef.current(f),
    });
    return () => handle.current.unregister();
  }, [auto, autoRadius]);

  useEffect(() => {
    if (handle.current) handle.current.setPinned(pinned);
  }, [pinned]);

  return (
    <Tag ref={el} className={`insp ${pinned ? 'is-pinned' : ''} ${className}`} {...rest}>
      <div className="insp__surface">{surface}</div>
      <div ref={layer} className="insp__layer" aria-hidden="true">
        {inspect}
      </div>
      {toggle && (
        <button
          type="button"
          className="insp__toggle"
          aria-pressed={pinned}
          onClick={() => setPinned((p) => !p)}
          data-lens="small"
        >
          <span className="insp__dot" aria-hidden="true" />
          {pinned ? 'Back to surface' : toggleLabel}
        </button>
      )}
    </Tag>
  );
}
