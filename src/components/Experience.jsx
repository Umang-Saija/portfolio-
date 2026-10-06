import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { experience, profile } from '../data/content';
import { tenure } from '../lib/hooks';
import { ArrowUpRight, Tick } from './Icons';

const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

function Ticket({ role, state }) {
  return (
    <article className={`ticket ticket--${state}`} data-tilt="4">
      <header className="ticket__top">
        <span className="status">{state === 'now' ? 'In progress' : 'Done'}</span>
        <span className="ticket__dates">{role.from} → {role.to}</span>
      </header>
      <h4 className="ticket__title">{role.title}</h4>
      <p className="ticket__where">{role.place ? `${role.company}, ${role.place}` : role.company}</p>
      {role.badge && <span className="ticket__stamp" aria-label="Promoted">Promoted</span>}
      <ul className="ticket__list">
        {role.points.map((p) => (
          <li key={p}><span className="ticket__tick" aria-hidden="true"><Tick /></span><span>{p}</span></li>
        ))}
      </ul>
      {role.gate && (
        <div className="gate" aria-label="Checks that must pass before launch">
          <p className="gate__h">Checked before every launch</p>
          <ul className="gate__list">
            {role.gate.map((g) => <li key={g}><i aria-hidden="true"><Tick /></i>{g}</li>)}
          </ul>
        </div>
      )}
    </article>
  );
}

const TITLES = ['', 'one title', 'two titles', 'three titles', 'four titles', 'five titles'];

/** Experience as a board: the current role is in progress, earlier roles (and the promotion stamp) are done. */
export default function Experience() {
  const root = useRef(null);
  const t = tenure();
  const [now, ...done] = experience;
  const titles = TITLES[experience.length] ?? `${experience.length} titles`;
  const years = t.years >= WORDS.length ? String(t.years) : WORDS[t.years];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from('.ticket__stamp', {
          scale: 2.6, rotate: -28, autoAlpha: 0, duration: 0.7, ease: 'power4.in',
          scrollTrigger: { trigger: '.board', start: 'top 55%', once: true },
          delay: 0.9,
        });
        gsap.from('.gate__list li', {
          scale: 0.6, autoAlpha: 0, duration: 0.5, stagger: 0.07, ease: 'back.out(2.2)',
          scrollTrigger: { trigger: '.gate', start: 'top 88%', once: true },
        });
        gsap.from('.col', {
          y: 70, rotate: (i) => [-2.2, 1.4, -1.2][i] ?? 0, autoAlpha: 0, duration: 1.2, stagger: 0.14, ease: 'expo.out',
          scrollTrigger: { trigger: '.board', start: 'top 82%', once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="experience" ref={root} className="sheet sheet--sun sheet--cover exp" data-tone="light" data-rail="experience" aria-labelledby="exp-h">
      <div className="inner">
        <div className="exp__head">
          <h2 id="exp-h" className="disp h2" data-stretch>
            <span className="ln">{years} years,</span> <span className="ln">{titles}.</span>
          </h2>
          <p className="exp__since">
            Joined Astound Digital as a QA Engineer in Sep 2022 and was promoted to Consultant QA Engineer in Jul 2025.
            Joined Anatta Design as a QA Analyst in Aug 2026.
            <b> {t.years} yr {t.months} mo</b> and counting.
          </p>
        </div>

        <div className="board">
          <section className="col" aria-label="Done">
            <h3 className="col__h">Done <i>{done.length}</i></h3>
            {done.map((role) => <Ticket key={role.id} role={role} state="done" />)}
          </section>

          <section className="col col--now" aria-label="In progress">
            <h3 className="col__h">In progress <i>1</i></h3>
            <Ticket role={now} state="now" />
          </section>

          <section className="col col--todo" aria-label="To do">
            <h3 className="col__h">To do <i>1</i></h3>
            <article className="ticket ticket--ghost" data-tilt="4">
              <h4 className="ticket__title">Your next release</h4>
              <p className="ticket__ghost">
                Launching something that can’t fail? The cheapest bug is the one that never ships. Let’s talk before it does.
              </p>
              <a className="btn" data-magnet="" href={profile.calendly} target="_blank" rel="noopener noreferrer">
                Book a 30-min call <ArrowUpRight />
              </a>
            </article>
          </section>
        </div>
      </div>
    </section>
  );
}
