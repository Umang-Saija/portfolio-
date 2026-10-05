import Pen from './Pen';

/**
 * Splits copy into masked word spans so GSAP can animate them without
 * touching React-owned DOM (no SplitText mutation, no hydration surprises).
 * `parts` is a string or an array of strings / { pen, shape } objects.
 *
 * Underline pens are drawn per word, so a marked phrase can wrap across
 * lines and every line still carries its own mark.
 */
export default function Words({ parts, mode = 'surface', inner = 'wd__in', penDelay = 0 }) {
  const list = Array.isArray(parts) ? parts : [parts];
  let key = 0;

  const word = (tok) => (
    <span className="wd" key={key++}>
      <span className={inner}>{tok}</span>
    </span>
  );

  const words = (text) =>
    text.split(/(\s+)/).map((tok) => {
      if (tok === '') return null;
      if (/^\s+$/.test(tok)) return ' ';
      return word(tok);
    });

  return list.map((p, i) => {
    if (typeof p === 'string') return <span key={i}>{words(p)}</span>;

    if ((p.shape || 'underline') === 'circle') {
      return (
        <Pen key={i} shape="circle" mode={mode} delay={penDelay}>
          {words(p.pen)}
        </Pen>
      );
    }

    const toks = p.pen.split(/\s+/).filter(Boolean);
    return (
      <span key={i}>
        {toks.map((t, j) => (
          <Pen key={j} shape="underline" mode={mode} delay={penDelay + j * 0.14}>
            {word(t)}
            {j < toks.length - 1 ? ' ' : ''}
          </Pen>
        ))}
      </span>
    );
  });
}
