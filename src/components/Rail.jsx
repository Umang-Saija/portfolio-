import { useEffect, useRef } from 'react';
import { scrollToId } from '../lib/scroll';

const STOPS = [
  { id: 'top', label: 'Hello' },
  { id: 'tests', label: 'What I test' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'bench', label: 'Bug hunt' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

/**
 * A quiet "where am I" rail on the right edge. The header announces the sheet under it with a
 * `sheetchange` event; this only toggles attributes, so scrolling never re-renders React.
 */
export default function Rail() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const set = (d) => {
      if (!d) return;
      el.dataset.tone = d.tone;
      el.querySelectorAll('[data-stop]').forEach((b) => b.toggleAttribute('data-on', b.dataset.stop === d.rail));
    };
    set(window.__sheet);
    const on = (e) => set(e.detail);
    window.addEventListener('sheetchange', on);
    return () => window.removeEventListener('sheetchange', on);
  }, []);

  return (
    <nav ref={ref} className="rail" aria-label="Page sections" data-tone="dark">
      <ul>
        {STOPS.map((s) => (
          <li key={s.id}>
            <button type="button" data-stop={s.id} aria-label={`Go to ${s.label}`} onClick={() => scrollToId(s.id)}>
              <span className="rail__label">{s.label}</span>
              <i className="rail__dot" />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
