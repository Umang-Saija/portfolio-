import { useLove, toggleLove } from '../love';

export const Heart = ({ filled }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="heart">
    <path d="M12 21s-7.2-4.4-9.6-9.1C.9 8.8 2.6 5 6.3 4.6c2.1-.2 3.9.9 5.7 3 1.8-2.1 3.6-3.2 5.7-3 3.7.4 5.4 4.2 3.9 7.3C19.2 16.6 12 21 12 21z" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

// Cut-paper confetti for the moment a heart is given: positions are fixed, so it is the same burst every time.
const BITS = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2;
  return { x: Math.cos(a) * (70 + (i % 3) * 22), y: Math.sin(a) * (54 + (i % 4) * 16) - 20, r: (i * 47) % 360, c: ['sun', 'blush', 'tangerine', 'chalk'][i % 4], heart: i % 3 === 0 };
});

const sayCount = (n) => (n === 1 ? '1 reader loved this note' : `${n.toLocaleString('en-US')} readers loved this note`);

/** The heart at the end of a note: one press, a paper burst, and a count of everyone who did the same. */
export default function Love({ note, title = 'Did this note help?' }) {
  const { count, loved, live, busy, bumped } = useLove(note);
  return (
    <div className={`love ${loved ? 'is-loved' : ''}`}>
      <div className="love__copy">
        <h2 className="love__h">{title}</h2>
        <p className="love__p">
          {loved
            ? 'Thank you. Every heart tells me to write more notes like this one.'
            : 'If it taught you something, give it a heart. It is the only thing I count here: no tracking, no sign-up.'}
        </p>
      </div>
      <div className="love__act">
        <button type="button" className="love__btn" onClick={() => toggleLove(note)} aria-pressed={loved} disabled={busy}
          aria-label={loved ? 'Take back your heart' : 'Love this note'}>
          <span className="love__burst" key={bumped || 0} aria-hidden="true">
            {loved && bumped && BITS.map((b, i) => (
              <i key={i} className={`bit bit--${b.c} ${b.heart ? 'bit--heart' : ''}`} style={{ '--x': `${b.x}px`, '--y': `${b.y}px`, '--r': `${b.r}deg` }} />
            ))}
          </span>
          <Heart filled={loved} />
        </button>
        <p className="love__count" aria-live="polite">
          {live && count !== null ? sayCount(count) : loved ? 'Loved, on this device' : ' '}
        </p>
      </div>
    </div>
  );
}
