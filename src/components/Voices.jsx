import { voices } from '../data/content';
import { asset } from '../lib/asset';
import { ArrowUpRight } from './Icons';

const PHOTO = { 'Sara Góez': 'sara-goez', 'Aaron Maass, MBA, MPH': 'aaron-maass' };

export default function Voices() {
  return (
    <section id="voices" className="sheet sheet--blush voices" data-tone="light" aria-labelledby="vo-h">
      <div className="inner">
        <h2 id="vo-h" className="disp h2" data-stretch>
          <span className="ln">In their</span> <span className="ln">words.</span>
        </h2>
        <p className="voices__note">Recommendations from colleagues, as written on LinkedIn.</p>

        <div className="quotes">
          {voices.map((v, i) => (
            <figure key={v.name} className={`quote ${i % 2 ? 'quote--b' : ''}`}>
              <blockquote className="quote__text">{v.quote}</blockquote>
              <figcaption className="quote__who">
                <img src={asset(`assets/v4/people/${PHOTO[v.name]}.webp`)} alt="" width="120" height="120" loading="lazy" decoding="async" />
                <span>
                  <b>{v.name}</b>
                  <small>{v.role}</small>
                  <small>{v.relation}</small>
                </span>
                <a className="quote__link" href={v.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${v.name} on LinkedIn`}>
                  LinkedIn <ArrowUpRight />
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
