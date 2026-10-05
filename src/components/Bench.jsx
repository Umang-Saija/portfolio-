import BugHunt from './BugHunt';
import BoundaryLab from './BoundaryLab';

/** The test bench: two small playable proofs that I do this for a living. */
export default function Bench() {
  return (
    <section id="bench" className="sheet sheet--ink bench" data-bg="BUGS" data-tone="dark" data-rail="bench" aria-labelledby="bench-h">
      <div className="inner">
        <div className="bench__head">
          <h2 id="bench-h" className="disp h2" data-stretch>
            <span className="ln">Find the</span> <span className="ln"><mark>5 bugs.</mark></span>
          </h2>
          <p className="bench__lede">
            Don’t take my word for it. I made up a checkout and broke it on purpose. Click anything that looks wrong, and poke the things you would poke.
          </p>
        </div>
        <BugHunt />
        <BoundaryLab />
      </div>
    </section>
  );
}
