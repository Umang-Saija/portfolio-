import { useLove } from '../love';
import { Heart } from './Love';

/** A note's hearts on the blog index, read-only. Shows nothing until there is a count to show. */
export default function LoveCount({ note }) {
  const { count, live, loved } = useLove(note);
  if (!live || count === null) return null;
  return (
    <span className={`lovecount ${loved ? 'is-loved' : ''}`} aria-label={`${count} hearts`}>
      <Heart filled={loved || count > 0} /> <span className="num">{count.toLocaleString('en-US')}</span>
    </span>
  );
}
