import { useLove, toggleLove } from '../love';
import { Heart } from './Love';

/** The heart in the header: the same love as the panel at the end of the note, always in reach. */
export default function LovePill({ note }) {
  const { count, loved, live, busy } = useLove(note);
  return (
    <button type="button" className={`pill pill--love ${loved ? 'is-loved' : ''}`} onClick={() => toggleLove(note)} aria-pressed={loved} disabled={busy}
      aria-label={loved ? 'Take back your heart' : 'Love this note'}>
      <Heart filled={loved} />
      <span className="num">{live && count !== null ? count.toLocaleString('en-US') : loved ? 'Loved' : 'Love'}</span>
    </button>
  );
}
