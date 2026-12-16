import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Check, Pause, Play, Sparkle } from 'lucide-react';
import { md } from '../../data/leadership';
import { about } from '../../data/company';
import { marqueeHonours } from '../../data/portfolio';
import { Counter, EASE, Reveal, ScrollWords, SectionLabel, SplitWords, Tilt } from '../ui/motion';
import VelocityMarquee from '../ui/VelocityMarquee';

export function HonoursStrip() {
  return (
    <div className="relative z-10 -rotate-[1.2deg] border-y border-line bg-surface py-5 md:py-7" aria-label="Recognitions">
      <VelocityMarquee baseSpeed={2}>
        {marqueeHonours.map((h) => (
          <span key={h} className="flex items-center gap-6 pr-6 font-display text-[clamp(1.6rem,3.6vw,3rem)] font-medium italic md:gap-10 md:pr-10">
            <span>{h}</span>
            <Sparkle size={22} className="text-accent" fill="currentColor" aria-hidden="true" />
          </span>
        ))}
      </VelocityMarquee>
    </div>
  );
}

/** The four corners of a camera viewfinder, drawn in as the film is revealed. */
function Viewfinder({ show }: { show: boolean }) {
  const corners = ['top-5 left-5 border-t-2 border-l-2 rounded-tl-xl', 'top-5 right-5 border-t-2 border-r-2 rounded-tr-xl', 'bottom-5 left-5 border-b-2 border-l-2 rounded-bl-xl', 'bottom-5 right-5 border-b-2 border-r-2 rounded-br-xl'];
  return (
    <>
      {corners.map((c, i) => (
        <motion.span
          key={c}
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 h-8 w-8 border-white/70 ${c}`}
          initial={{ opacity: 0, scale: 1.8 }}
          animate={show ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 1.1 + i * 0.07, ease: EASE }}
        />
      ))}
    </>
  );
}

/** Rtn. P. Prasad walking the red carpet: a muted, looping film that plays only while on screen. */
function FounderFilm() {
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' });
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const [paused, setPaused] = useState(!!reduce);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -40, reduce ? 0 : 40]);
  const zoom = useTransform(scrollYProgress, [0, 0.5, 1], [reduce ? 1.05 : 1.18, 1.05, reduce ? 1.05 : 1.12]);

  // play while visible (and not paused by the visitor); stop when scrolled away
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView && !paused) void v.play().catch(() => setPaused(true));
    else v.pause();
  }, [inView, paused]);

  return (
    <div ref={ref} className="relative">
      <Tilt max={5} glare={false} className="rounded-[36px]">
        <motion.div
          className="relative aspect-[4/5] overflow-hidden rounded-[36px] border border-line bg-[#15110f]"
          initial={{ clipPath: 'inset(100% 0% 0% 0% round 36px)' }}
          animate={seen ? { clipPath: 'inset(0% 0% 0% 0% round 36px)' } : {}}
          transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div className="absolute inset-[-6%_0]" style={{ y }}>
            <motion.video
              ref={video}
              src={md.walk.video}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Rtn. P. Prasad walking the red carpet at an awards evening"
              className="h-full w-full object-cover"
              style={{ scale: zoom }}
              initial={{ filter: 'brightness(0.4) saturate(0.6)' }}
              animate={seen ? { filter: 'brightness(1) saturate(1)' } : {}}
              transition={{ duration: 2, delay: 0.6, ease: EASE }}
            />
          </motion.div>

          {/* cinematic grade: warm light from above, dark edges */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: 'radial-gradient(70% 50% at 50% 0%, rgba(214,181,165,0.55), transparent 70%)' }} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 120px rgba(0,0,0,0.55)' }} />
          <Viewfinder show={seen} />

          <motion.div
            className="absolute top-10 left-10 z-20 hidden items-center gap-2 rounded-full sm:flex bg-black/45 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-white uppercase backdrop-blur-md"
            initial={{ opacity: 0, y: -10 }}
            animate={seen ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.4, ease: EASE }}
          >
            <span className={`h-1.5 w-1.5 rounded-full bg-[#fa373c] ${paused ? '' : 'animate-pulse'}`} />
            On the red carpet
          </motion.div>

          <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-7 pt-24 text-white">
            <div className="overflow-hidden">
              <motion.p className="text-lg font-semibold tracking-[-0.02em]" initial={{ y: '110%' }} animate={seen ? { y: '0%' } : {}} transition={{ duration: 1, delay: 1.2, ease: EASE }}>
                {md.name}
              </motion.p>
              <motion.p className="text-sm text-white/70" initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 1.4 }}>
                {md.title}
              </motion.p>
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play the film' : 'Pause the film'}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
            >
              {paused ? <Play size={15} className="translate-x-[1px]" fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
            </button>
          </div>
        </motion.div>
      </Tilt>
      <Reveal delay={0.3} className="glass absolute -top-5 right-3 z-30 rounded-2xl px-4 py-3 sm:-top-6 sm:-right-3 sm:px-5 sm:py-4 md:-right-8">
        <p className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Record</p>
        <p className="font-display text-3xl font-semibold sm:text-4xl">
          <Counter to={100} />
          <span className="text-accent-text"> plots</span>
        </p>
        <p className="text-xs text-muted">sold in a single month</p>
      </Reveal>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="gutter relative py-28 md:py-40" aria-labelledby="about-title">
      <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <FounderFilm />
        </div>

        <div>
          <SectionLabel index="01">The Founder</SectionLabel>
          <SplitWords
            as="h2"
            text="From plots on the city’s edge to a group that builds _whole communities._"
            className="mt-8 text-[clamp(2.6rem,5.8vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.02em]"
          />
          <span id="about-title" className="sr-only">
            About Rtn. P. Prasad
          </span>

          <ScrollWords
            text={md.bio[0]}
            highlight={['results-driven', 'affordable,', 'transparent']}
            className="mt-12 max-w-[60ch] text-[clamp(1.15rem,1.7vw,1.5rem)] leading-[1.5] tracking-[-0.01em]"
          />

          <Reveal className="mt-8 max-w-[62ch] space-y-5 text-[15px] md:text-[17px] leading-relaxed text-muted">
            <p>{md.bio[1]}</p>
            <p>{about.journey}</p>
          </Reveal>

          <ul className="mt-14 divide-y divide-line border-y border-line">
            {md.milestones.map((m, i) => (
              <motion.li
                key={m}
                className="group flex items-center gap-5 py-5"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
              >
                <span className="font-mono text-xs text-faint">0{i + 1}</span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                  <Check size={14} aria-hidden="true" />
                </span>
                <span className="text-[15px] md:text-[17px] transition-transform duration-500 group-hover:translate-x-2">{m}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
