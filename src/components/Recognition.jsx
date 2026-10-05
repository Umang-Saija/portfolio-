import { legend, education } from '../data/content';
import { asset } from '../lib/asset';

export default function Recognition() {
  return (
    <section id="recognition" className="sheet sheet--chalk recog" data-bg="LEGEND" data-tone="light" data-rail="credentials" aria-labelledby="rc-h">
      <div className="inner recog__grid">
        <div className="legend">
          <div className="legend__badge" data-tilt="12" data-glare="" style={{ '--mask': `url(${asset('assets/v4/stickers/agentforce-legend.webp')})` }}>
            <img
              src={asset('assets/v4/stickers/agentforce-legend.webp')}
              alt="Salesforce Agentblazer Legend badge"
              width="472" height="480" loading="lazy" decoding="async"
            />
            <i className="legend__shine" aria-hidden="true" />
          </div>
          <div>
            <h2 id="rc-h" className="legend__h disp">{legend.title}</h2>
            <p className="legend__years">{legend.years}</p>
            <p className="legend__body">{legend.body}</p>
          </div>
        </div>

        <article className="edu" data-tilt="5">
          <p className="edu__tag">Education</p>
          <h3 className="edu__deg">{education.degree}</h3>
          <p className="edu__school">{education.school}</p>
          <p className="edu__years">{education.years}</p>
          <p className="edu__focus">{education.focus}</p>
        </article>
      </div>
    </section>
  );
}
