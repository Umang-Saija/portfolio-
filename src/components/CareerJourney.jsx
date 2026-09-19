import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { GraduationCap, Briefcase, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

const milestones = [
  {
    id: 'education',
    period: "2018 - '22",
    current: false,
    title: 'Bachelor of Technology',
    company: 'Marwadi University',
    location: 'Rajkot, GJ',
    points: [
      'Foundations in software engineering, **data structures**, and database management systems.',
      'Mastered core **SDLC and STLC**, boundary value analysis, and equivalence partitioning.',
      'Hands-on coursework in **relational database integrity** testing and automation principles.',
    ],
    icon: GraduationCap,
    accent: 'amber',
  },
  {
    id: 'associate',
    period: "Sep '22 - Jul '25",
    current: false,
    title: 'Associate QA Engineer',
    company: 'Astound Digital',
    location: 'Ahmedabad, GJ',
    points: [
      "Onboarded into Astound Digital's premier **digital commerce** engineering practice.",
      'Functional and regression validation across **Salesforce Commerce Cloud** storefronts.',
      'Logged and tracked **high-priority defects** across live enterprise client programs.',
    ],
    icon: Briefcase,
    accent: 'sky',
  },
  {
    id: 'consultant',
    period: "Jul '25 -",
    current: true,
    title: 'Consultant QA Engineer',
    company: 'Astound Digital',
    location: 'Ahmedabad, GJ',
    points: [
      'Promoted in recognition of consistent **enterprise delivery** and technical leadership.',
      'Mentors QA engineers while driving a **quality-first** engineering culture across teams.',
      'Runs technical hiring interviews and partners with leadership to **evolve QA process**.',
    ],
    icon: ShieldCheck,
    accent: 'indigo',
  },
];

const ACCENTS = {
  amber: { dot: 'bg-amber-400', ring: 'shadow-amber-400/40', tile: 'text-amber-300 bg-amber-400/10 border-amber-400/25' },
  sky: { dot: 'bg-sky-400', ring: 'shadow-sky-400/40', tile: 'text-sky-300 bg-sky-400/10 border-sky-400/25' },
  indigo: { dot: 'bg-[#6C82FF]', ring: 'shadow-[#455CE9]/50', tile: 'text-[#9DACFF] bg-[#455CE9]/15 border-[#455CE9]/35' },
};

/** Renders **bolded** spans without pulling in a markdown dependency. */
function Emphasised({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((chunk, i) =>
    chunk.startsWith('**') && chunk.endsWith('**') ? (
      <strong key={i} className="font-medium text-white">
        {chunk.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{chunk}</React.Fragment>
    )
  );
}

function DatePill({ milestone }) {
  const accent = ACCENTS[milestone.accent];
  return (
    <div
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] sm:text-xs font-mono ${
        milestone.current
          ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
          : 'border-white/15 bg-white/[0.06] text-[#B6BABC]'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${milestone.current ? 'bg-emerald-400' : accent.dot}`} />
      {milestone.period}
      {milestone.current && <span className="text-emerald-400">Present</span>}
    </div>
  );
}

function Card({ milestone, focus }) {
  const Icon = milestone.icon;
  const accent = ACCENTS[milestone.accent];

  return (
    <motion.article
      style={focus ? { opacity: focus.opacity, scale: focus.scale } : undefined}
      className="w-[min(84vw,var(--stop-w))] shrink-0 rounded-3xl border border-white/10 bg-[#1A1B1F] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:p-7"
    >
      <header className="flex items-start gap-3.5">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.tile}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="text-lg font-normal leading-snug tracking-tight text-white">{milestone.title}</h4>
          <p className="mt-0.5 truncate text-sm text-[#999D9E]">{milestone.company}</p>
        </div>
        <span className="mt-1 inline-flex shrink-0 items-center gap-1 text-[11px] font-mono text-[#999D9E]">
          <MapPin className="h-3 w-3" />
          {milestone.location}
        </span>
      </header>

      <ul className="mt-5 space-y-3 border-t border-white/[0.07] pt-5">
        {milestone.points.map((point) => (
          <li key={point} className="flex gap-2.5 text-[13px] font-light leading-relaxed text-white/60">
            <span className={`mt-[7px] h-1 w-1 shrink-0 rounded-full ${accent.dot}`} />
            <span>
              <Emphasised text={point} />
            </span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

/** One rail position: pill, tether and card, flipped above or below the line. */
function TimelineStop({ milestone, index, x, viewportWidth }) {
  const ref = useRef(null);
  const below = index % 2 === 0;
  const accent = ACCENTS[milestone.accent];

  // The compact strip has no scrub to read from, so the cards stay at rest.
  const still = useMotionValue(0);
  const source = x ?? still;

  // Distance from the centre of the screen drives the focus falloff, so the
  // card being read is the only one at full strength.
  const focusValue = useTransform(source, (xv) => {
    const el = ref.current;
    if (!el || !viewportWidth) return 1;
    const centre = el.offsetLeft + el.offsetWidth / 2 + xv;
    const distance = Math.abs(centre - viewportWidth / 2);
    return Math.max(0, Math.min(1, 1 - distance / (viewportWidth * 0.46)));
  });

  const focus = {
    opacity: useTransform(focusValue, [0, 1], [0.18, 1]),
    scale: useTransform(focusValue, [0, 1], [0.93, 1]),
  };

  const tether = (
    <div className="flex flex-col items-center" aria-hidden="true">
      <div className={`h-9 w-px ${below ? 'bg-gradient-to-b' : 'bg-gradient-to-t'} from-white/25 to-transparent`} />
      <span className={`-mt-1 h-2 w-2 rounded-full ${accent.dot} shadow-[0_0_10px] ${accent.ring}`} />
    </div>
  );

  return (
    <div ref={ref} className={`flex shrink-0 flex-col items-center ${below ? 'pt-8' : 'pb-8'}`}>
      {below ? (
        <>
          <DatePill milestone={milestone} />
          {tether}
          <Card milestone={milestone} focus={focus} />
        </>
      ) : (
        <>
          <Card milestone={milestone} focus={focus} />
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className={`mb-[-4px] h-2 w-2 rounded-full ${accent.dot} shadow-[0_0_10px] ${accent.ring}`} />
            <div className="h-9 w-px bg-gradient-to-b from-transparent to-white/25" />
          </div>
          <DatePill milestone={milestone} />
        </>
      )}
    </div>
  );
}

function SectionHeading() {
  return (
    <div className="pointer-events-none relative z-20 px-5 text-center">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#6C82FF]">
          <Sparkles className="h-3.5 w-3.5" />
          Experience
        </span>
        <h3 className="mt-3 text-3xl font-normal tracking-tight text-white sm:text-5xl">
          the journey so far
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm font-light leading-relaxed text-[#999D9E]">
          From a Computer Engineering degree to Consultant QA leading enterprise quality architecture at Astound Digital.
        </p>
      </motion.div>
    </div>
  );
}

export default function CareerJourney() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [metrics, setMetrics] = useState({ distance: 0, viewportWidth: 0, viewportHeight: 0 });

  // Under 1024px, or with reduced motion, the rail becomes a swipeable strip:
  // hijacking vertical scroll to move content sideways is hostile on touch.
  const [compact, setCompact] = useState(true);

  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 1023px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCompact(narrow.matches || reduced.matches);
    sync();
    narrow.addEventListener('change', sync);
    reduced.addEventListener('change', sync);
    return () => {
      narrow.removeEventListener('change', sync);
      reduced.removeEventListener('change', sync);
    };
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setMetrics({
      distance: Math.max(0, track.scrollWidth - window.innerWidth),
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    });
  }, []);

  useEffect(() => {
    if (compact) return undefined;
    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [compact, measure]);

  // Progress is read from the section's own rect each frame. useScroll caches
  // the target's height on mount, and this section only learns its height once
  // the track has been measured, so the cached value is always wrong.
  const x = useMotionValue(0);

  useEffect(() => {
    if (compact) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const progress = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      x.set(-progress * metrics.distance);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [compact, metrics.distance, x]);

  if (compact) {
    return (
      <section id="journey" className="relative overflow-hidden bg-[#121316] py-16 text-white">
        <Backdrop />
        <SectionHeading />
        <div
          style={{ '--stop-w': '340px' }}
          className="relative z-10 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {milestones.map((milestone, index) => (
            <div key={milestone.id} className="snap-center">
              <TimelineStop milestone={milestone} index={index} x={null} viewportWidth={0} />
            </div>
          ))}
        </div>
        <p className="relative z-10 text-center text-[11px] font-mono text-[#6F7477]">swipe to move through the roles</p>
      </section>
    );
  }

  // The section stays pinned for exactly as long as the track needs to travel.
  const height = metrics.viewportHeight + metrics.distance;

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-[#121316] text-white"
      style={{ height: height ? `${height}px` : '100vh' }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <Backdrop />
        <SectionHeading />

        <div className="relative mt-10">
          {/* The rail sits behind the cards and spans the full viewport. */}
          <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          {/* Half a viewport of lead-in and lead-out either side, so the first
              and last cards each come to rest dead centre. This padding is also
              what creates the scroll distance when there are only a few roles. */}
          <motion.div
            ref={trackRef}
            style={{ x, '--stop-w': '440px' }}
            className="relative flex w-max items-center gap-16 px-[calc(50vw-220px)]"
          >
            {milestones.map((milestone, index) => (
              <TimelineStop
                key={milestone.id}
                milestone={milestone}
                index={index}
                x={x}
                viewportWidth={metrics.viewportWidth}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Backdrop() {
  return (
    <>
      <div className="pointer-events-none absolute left-10 top-1/4 h-[420px] w-[420px] rounded-full bg-[#455CE9]/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-10 h-[380px] w-[380px] rounded-full bg-emerald-500/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
    </>
  );
}
