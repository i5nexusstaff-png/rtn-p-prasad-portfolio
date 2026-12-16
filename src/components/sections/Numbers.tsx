import { useRef } from 'react';
import { motion, useInView, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Building2, Construction, HeartHandshake, LandPlot, Layers, Sparkle, TrendingUp, type LucideIcon } from 'lucide-react';
import { verifiedStats, type Stat } from '../../data/company';
import { Counter, EASE, SplitWords, Tilt } from '../ui/motion';

const ICONS: Record<string, LucideIcon> = {
  'sq. ft. area sold out': LandPlot,
  'completed projects': Building2,
  'happy customers': HeartHandshake,
  'ongoing projects': Construction,
  'plots sold in a single month': TrendingUp,
  'sq. ft. area in pipeline': Layers,
};

/** Each card's column drifts at its own speed as the section scrolls past. */
const DRIFT = [20, -14, 28];

function StatCard({ s, i, progress }: { s: Stat; i: number; progress: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const reduce = useReducedMotion();
  const d = reduce ? 0 : DRIFT[i % 3];
  const y = useTransform(progress, [0, 1], [d, -d]);
  const Icon = ICONS[s.label] ?? Sparkle;
  const delay = (i % 3) * 0.12 + Math.floor(i / 3) * 0.18;

  return (
    <motion.div ref={ref} style={{ y }} className="[perspective:1200px]">
      <motion.div
        initial={{ opacity: 0, rotateX: 55, y: 80, filter: 'blur(10px)' }}
        animate={inView ? { opacity: 1, rotateX: 0, y: 0, filter: 'blur(0px)' } : {}}
        transition={{ duration: 1.3, delay, ease: EASE }}
        style={{ transformOrigin: '50% 100%' }}
      >
        <Tilt max={7} glare={false} className="group rounded-[22px]">
          <div className="relative overflow-hidden rounded-[22px] border border-line bg-bg/80 p-4 shadow-[0_24px_48px_-32px_rgba(59,47,42,0.35)] backdrop-blur-sm transition-colors duration-500 group-hover:border-accent/60 sm:p-5 md:p-7">
            {/* one light sweep across the card as it lands */}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              initial={{ x: '0%' }}
              animate={inView ? { x: '420%' } : {}}
              transition={{ duration: 1.6, delay: delay + 0.7, ease: EASE }}
            />

            <div className="flex items-start justify-between gap-4">
              <span className="font-mono text-[11px] tracking-[0.24em] text-faint">{String(i + 1).padStart(2, '0')}</span>
              <span className="relative grid h-9 w-9 place-items-center sm:h-10 sm:w-10 md:h-11 md:w-11">
                <svg viewBox="0 0 56 56" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
                  <circle cx="28" cy="28" r="26" fill="none" stroke="var(--line)" strokeWidth="1.5" />
                  <motion.circle
                    cx="28"
                    cy="28"
                    r="26"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    // framer-motion's types reject pathLength here; the values work (same cast as Ventures.tsx)
                    initial={{ pathLength: 0 } as never}
                    animate={{ pathLength: inView ? 1 : 0 } as never}
                    transition={{ duration: 2.2, delay: delay + 0.3, ease: EASE }}
                  />
                </svg>
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  animate={inView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ type: 'spring', stiffness: 220, damping: 14, delay: delay + 0.5 }}
                  className="text-accent-text transition-transform duration-500 group-hover:scale-110"
                >
                  <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                </motion.span>
              </span>
            </div>

            <p className="mt-3 font-display text-[clamp(2rem,4.2vw,3.6rem)] leading-none font-semibold tracking-[-0.02em] sm:mt-5 md:mt-7">
              <Counter to={s.value} />
              <span className="gilded font-serif italic">{s.suffix}</span>
            </p>
            <p className="mt-1.5 text-[13px] leading-snug text-muted sm:mt-2 sm:text-sm">{s.label}</p>

            <span className="mt-4 block h-px w-full bg-line sm:mt-5 md:mt-6" aria-hidden="true">
              <motion.span
                className="block h-px origin-left bg-gradient-to-r from-accent to-transparent"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 1.6, delay: delay + 0.6, ease: EASE }}
              />
            </span>
            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent transition-[width] duration-700 group-hover:w-full" aria-hidden="true" />
          </div>
        </Tilt>
      </motion.div>
    </motion.div>
  );
}

/** The group's record in figures: its own light band between the founder's story and Vision 2045. */
export default function Numbers() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const ghostX = useTransform(scrollYProgress, [0, 1], reduce ? ['-10%', '-10%'] : ['5%', '-35%']);
  const glowX = useTransform(scrollYProgress, [0, 1], ['15%', '85%']);
  const glow = useMotionTemplate`radial-gradient(45% 55% at ${glowX} 30%, var(--glow), transparent 70%)`;
  const ghost = verifiedStats.map((s) => `${s.value.toLocaleString('en-IN')}${s.suffix}`).join('  ·  ');

  return (
    <section ref={ref} id="numbers" aria-labelledby="numbers-title" className="gutter relative overflow-hidden bg-surface py-20 md:py-28">
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]"
      />
      {/* outlined figures sliding behind the heading */}
      <motion.p
        aria-hidden="true"
        style={{ x: ghostX, WebkitTextStroke: '1px var(--line)' }}
        className="pointer-events-none absolute top-12 left-0 font-display text-[clamp(4rem,10vw,9rem)] leading-none font-semibold whitespace-nowrap text-transparent select-none md:top-16"
      >
        {ghost}
      </motion.p>

      <div className="relative">
        <motion.div
          className="flex items-center gap-4 font-mono text-[11px] tracking-[0.24em] text-muted uppercase"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          <span>By the numbers</span>
          <motion.span
            className="h-px w-16 origin-left bg-gradient-to-r from-accent to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
          />
        </motion.div>

        <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SplitWords
            as="h2"
            text="Built plot by plot, _proven in numbers._"
            className="max-w-[18ch] text-[clamp(2rem,4vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.02em]"
          />
          <motion.p
            className="max-w-[36ch] text-[14px] md:text-[15px] leading-relaxed text-muted md:text-right"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1, delay: 0.4, ease: EASE }}
          >
            Since 2010, the i5 Group has turned approved land into homes for families across Chennai and Tamil Nadu.
          </motion.p>
        </div>
        <span id="numbers-title" className="sr-only">
          The i5 Group by the numbers
        </span>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 lg:grid-cols-3 lg:gap-5">
          {verifiedStats.map((s, i) => (
            <StatCard key={s.label} s={s} i={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
