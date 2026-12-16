import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, Award, Play } from 'lucide-react';
import { roles, heroLine } from '../../data/portfolio';
import { md } from '../../data/leadership';
import { useSmoothScroll } from '../../hooks/smoothScroll';
import { useDesktop } from '../../hooks/useMedia';
import { useTheme } from '../../lib/theme';
import { useOverlays } from '../Overlays';
import { EASE, EASE_IN_OUT, Magnetic } from '../ui/motion';
import RotatingBadge from '../ui/RotatingBadge';
import { I5Mark } from '../ui/I5Logo';
import FounderSocials from '../ui/FounderSocials';

const NAME = 'PRASAD';
// pathLength is typed loosely by framer-motion on <path>; these keep the call sites typed.
const DRAW_FROM = { pathLength: 0 } as unknown as { opacity: number };
const DRAW_TO = { pathLength: 1 } as unknown as { opacity: number };

function RotatingRole({ start }: { start: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!start) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % roles.length), 2800);
    return () => window.clearInterval(id);
  }, [start]);
  return (
    <span className="relative inline-flex h-[1.35em] max-w-[calc(100vw-4.5rem)] overflow-hidden align-bottom" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={roles[i]}
          className="inline-block truncate whitespace-nowrap"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0, transition: { duration: 0.3 } }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function LocalTime() {
  const [t, setT] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">Chennai {t} IST</span>;
}

/** The arched doorway behind the portrait: drawn on entry, like an architect's line. */
function Arch({ ready }: { ready: boolean }) {
  return (
    <svg viewBox="0 0 400 640" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="arch-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.22" />
          <stop offset="0.55" stopColor="var(--accent)" stopOpacity="0.06" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d="M20 640 V200 A180 180 0 0 1 380 200 V640"
        fill="url(#arch-fill)"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1.6, delay: 0.9 }}
      />
      <motion.path
        d="M20 640 V200 A180 180 0 0 1 380 200 V640"
        fill="none"
        stroke="var(--accent)"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
        initial={DRAW_FROM}
        animate={ready ? DRAW_TO : {}}
        transition={{ duration: 2.4, delay: 0.5, ease: EASE_IN_OUT }}
      />
      <motion.path
        d="M44 640 V212 A156 156 0 0 1 356 212 V640"
        fill="none"
        stroke="var(--fg)"
        strokeOpacity="0.12"
        strokeWidth="1"
        strokeDasharray="3 7"
        vectorEffect="non-scaling-stroke"
        initial={DRAW_FROM}
        animate={ready ? DRAW_TO : {}}
        transition={{ duration: 2.8, delay: 0.8, ease: EASE_IN_OUT }}
      />
    </svg>
  );
}

function FloatCard({ ready, delay, className, children }: { ready: boolean; delay: number; className: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 1, delay, ease: EASE }}
      className={`absolute z-30 ${className}`}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: delay * 2 }}
        className="glass rounded-2xl px-4 py-3 shadow-[var(--shadow)]"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const desktop = useDesktop();
  const { scrollTo } = useSmoothScroll();
  const { openVideo } = useOverlays();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 180]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.92]);
  const nameX = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-16%']);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -110]);
  const fade = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  // pointer: 3D tilt of the portrait + a blueprint grid revealed under the cursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const rotY = useTransform(px, (v) => v * 0.9);
  const rotX = useTransform(py, (v) => v * -0.7);
  const nameShift = useTransform(px, (v) => v * -1.4);
  const gx = useMotionValue(-999);
  const gy = useMotionValue(-999);
  const mask = useMotionTemplate`radial-gradient(260px circle at ${gx}px ${gy}px, #000 0%, transparent 70%)`;

  // a full turn of the portrait whenever the lights switch
  const theme = useTheme();
  const spin = useAnimationControls();
  const firstTheme = useRef(true);
  useEffect(() => {
    if (firstTheme.current) {
      firstTheme.current = false;
      return;
    }
    if (reduce) return;
    spin.set({ rotateY: 0 });
    void spin.start({ rotateY: 360, transition: { duration: 1.4, ease: [0.76, 0, 0.24, 1] } });
  }, [theme, reduce, spin]);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    mx.set((e.clientX / window.innerWidth - 0.5) * 16);
    my.set((e.clientY / window.innerHeight - 0.5) * 10);
    const r = e.currentTarget.getBoundingClientRect();
    gx.set(e.clientX - r.left);
    gy.set(e.clientY - r.top);
  };

  const fadeIn = (delay: number) => ({
    initial: 'hidden' as const,
    animate: ready ? 'show' : 'hidden',
    variants: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 1, delay, ease: EASE } } },
  });

  const portrait = (
    <motion.div className="relative h-full" style={{ perspective: 1400 }}>
      <div className="absolute inset-x-[2%] top-[4%] bottom-0">
        <Arch ready={ready} />
      </div>
      <motion.div
        className="relative h-full"
        initial={{ clipPath: 'inset(100% -30% 0% -30%)' }}
        animate={ready ? { clipPath: 'inset(-30% -30% 0% -30%)' } : {}}
        transition={{ duration: 1.6, delay: 0.35, ease: EASE_IN_OUT }}
      >
        <motion.div
          className="h-full"
          initial={{ rotateY: reduce ? 0 : -24, z: reduce ? 0 : -120 }}
          animate={ready ? { rotateY: 0, z: 0 } : {}}
          transition={{ duration: 2.2, delay: 0.4, ease: EASE }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <motion.div animate={spin} className="h-full" style={{ transformStyle: 'preserve-3d' }}>
            <motion.img
              src={md.portrait}
              alt="Rtn. P. Prasad, Founder & Chairman of the i5 Group of Companies"
              width={891}
              height={1488}
              {...{ fetchpriority: "high" }}
              className="portrait relative mx-auto h-full w-auto max-w-none object-contain object-bottom select-none"
              style={{ rotateY: rotY, rotateX: rotX }}
              draggable={false}
            />
          </motion.div>
        </motion.div>
      </motion.div>
      {/* floor light */}
      <div aria-hidden="true" className="absolute -bottom-2 left-1/2 h-10 w-[80%] -translate-x-1/2 rounded-[50%] opacity-80 blur-xl" style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }} />
    </motion.div>
  );

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onMove}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24 lg:h-[100svh] lg:min-h-[720px] lg:pt-28"
      aria-label="Introduction"
    >
      {/* light */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-[25vh] right-[-15vw] -z-10 h-[150vh] w-[85vw]" style={{ background: 'radial-gradient(45% 45% at 62% 38%, var(--glow), transparent 70%)' }} />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[30vh] -left-[20vw] -z-10 h-[90vh] w-[70vw]" style={{ background: 'radial-gradient(closest-side, var(--glow-2), transparent)' }} />
      {/* drifting blush and champagne light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="orb top-[8%] left-[-6%] h-[38vmax] w-[38vmax] opacity-60" style={{ background: 'radial-gradient(closest-side, #f7e6dd, transparent)', ['--orb-x' as string]: '8vw', ['--orb-y' as string]: '6vh', ['--orb-t' as string]: '26s' }} />
        <span className="orb top-[40%] right-[-10%] h-[32vmax] w-[32vmax] opacity-50" style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)', ['--orb-x' as string]: '-7vw', ['--orb-y' as string]: '-8vh', ['--orb-t' as string]: '21s' }} />
        <span className="orb bottom-[-12%] left-[30%] h-[26vmax] w-[26vmax] opacity-40" style={{ background: 'radial-gradient(closest-side, #ead3c7, transparent)', ['--orb-x' as string]: '5vw', ['--orb-y' as string]: '-5vh', ['--orb-t' as string]: '30s' }} />
      </div>
      {/* blueprint grid: faint everywhere, bright where the cursor is */}
      <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />
      <motion.div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 -z-10" style={{ WebkitMaskImage: mask, maskImage: mask }} />

      {desktop && (
        <motion.div style={{ y: portraitY, scale: portraitScale }} className="absolute right-[4vw] bottom-0 z-10 h-[calc(100svh-5rem)] max-h-[1000px] w-[min(40vw,600px)] origin-bottom xl:right-[8vw]">
          {portrait}
          <div className="absolute bottom-[26%] -left-[14%] z-30">
            <RotatingBadge ready={ready} onClick={() => scrollTo('#about')} />
          </div>
          <FloatCard ready={ready} delay={1.5} className="top-[22%] -right-[6%]">
            <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
              <Award size={13} className="text-accent" aria-hidden="true" /> The Times of India
            </p>
            <p className="mt-1 text-sm font-semibold">Trailblazer, Tamil Nadu 2026</p>
          </FloatCard>
          <FloatCard ready={ready} delay={1.7} className="bottom-[12%] -right-[4%]">
            <p className="font-display text-3xl font-semibold">
              10M <span className="text-base text-accent-text">sq. ft.</span>
            </p>
            <p className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Area sold out</p>
          </FloatCard>
        </motion.div>
      )}

      <div className="gutter relative flex flex-1 flex-col justify-center pb-6 lg:pb-16">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-20 lg:max-w-[50%]">
          <motion.div {...fadeIn(0.05)} className="glass inline-flex w-fit items-center gap-3 rounded-full px-4 py-1.5 text-[12px] text-muted">
            <I5Mark className="h-5 w-auto" />
            <span className="text-fg">Founder &amp; Chairman</span>
            <span className="hidden h-3 w-px bg-line sm:block" />
            <span className="hidden sm:inline">i5 Group of Companies</span>
          </motion.div>

          <motion.p {...fadeIn(0.15)} className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-serif text-[clamp(2rem,3.6vw,3.4rem)] leading-none italic">Rtn. P.</span>
            <span className="max-w-full font-mono text-[10px] tracking-[0.12em] text-muted uppercase sm:text-[11px] sm:tracking-[0.18em]">
              <span className="text-faint">— </span>
              <span className="text-accent-text">
                <RotatingRole start={ready} />
              </span>
            </span>
          </motion.p>
        </motion.div>

        {/* The giant name. The portrait stands in front of it. */}
        <motion.h1
          style={{ x: nameX, letterSpacing: '0.025em' }}
          className="relative z-0 mt-2 text-[20.5vw] leading-[0.9] font-semibold whitespace-nowrap select-none lg:text-[clamp(5rem,11.4vw,14rem)]"
          aria-label="Rtn. P. Prasad"
        >
          {ready && (
            <span aria-hidden="true" className="pointer-events-none absolute inset-0">
              <span className="twinkle top-[8%] left-[2%]" style={{ ['--tw-d' as string]: '1.6s' }} />
              <span className="twinkle top-[2%] left-[46%] scale-75" style={{ ['--tw-d' as string]: '2.6s', ['--tw-t' as string]: '3.8s' }} />
              <span className="twinkle bottom-[14%] left-[30%]" style={{ ['--tw-d' as string]: '3.4s', ['--tw-t' as string]: '4.2s' }} />
              <span className="twinkle top-[18%] right-[4%] lg:right-auto lg:left-[88%]" style={{ ['--tw-d' as string]: '2.1s', ['--tw-t' as string]: '3.5s' }} />
            </span>
          )}
          {/* one mask for the whole word, so no letter ever has its edges clipped */}
          <motion.span aria-hidden="true" className="inline-block overflow-hidden px-[0.04em] pt-[0.04em] pb-[0.06em] align-bottom" style={{ x: nameShift }}>
            {NAME.split('').map((c, i) => (
              <motion.span
                key={i}
                className="inline-block text-fg will-change-transform"
                initial={{ y: '110%', rotate: 5 }}
                animate={ready ? { y: '0%', rotate: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.2 + i * 0.07, ease: EASE }}
              >
                {c}
              </motion.span>
            ))}
          </motion.span>
        </motion.h1>

        <motion.div style={{ y: textY, opacity: fade }} className="relative z-20 mt-8 lg:mt-10 lg:max-w-[44%] xl:max-w-[38%]">
          <motion.p {...fadeIn(0.7)} className="max-w-[38ch] text-[clamp(1.05rem,1.45vw,1.3rem)] leading-[1.45] tracking-[-0.01em] text-muted">
            {heroLine.split('first address').map((part, i) =>
              i === 0 ? (
                <span key={i}>{part}</span>
              ) : (
                <span key={i}>
                  <span className="gilded font-serif text-[1.15em] font-semibold italic">first address</span>
                  {part}
                </span>
              ),
            )}
          </motion.p>

          <motion.div {...fadeIn(0.9)} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#about');
                }}
                className="sheen group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent shadow-[0_18px_40px_-14px_rgba(182,139,120,0.7)] transition-[background-color,box-shadow] duration-500 hover:bg-accent-text hover:shadow-[0_22px_50px_-14px_rgba(140,100,82,0.75)]"
              >
                Explore the journey
                <ArrowDownRight size={16} className="transition-transform duration-500 group-hover:rotate-[-45deg]" />
              </a>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                data-cursor="play"
                onClick={() => openVideo({ id: md.messageVideo, title: 'The Untold Success Story of Rtn. P. Prasad' })}
                className="group inline-flex items-center gap-3 rounded-full border border-line bg-bg/60 py-2 pr-6 pl-2 text-sm font-medium backdrop-blur-md transition-colors hover:border-accent"
              >
                <span className="relative grid h-9 w-9 place-items-center rounded-full bg-fg text-bg">
                  <span className="absolute inset-0 animate-ping rounded-full bg-fg/30" />
                  <Play size={13} className="relative translate-x-[1px]" fill="currentColor" />
                </span>
                Watch his story
              </button>
            </Magnetic>
          </motion.div>

          <motion.div {...fadeIn(1.05)} className="mt-7 flex items-center gap-4">
            <span className="font-mono text-[10px] tracking-[0.22em] text-muted uppercase">Follow</span>
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            <FounderSocials show={ready} delay={1.15} />
          </motion.div>
        </motion.div>

        {!desktop && <div className="relative z-10 -mx-4 mt-8 h-[min(62svh,125vw)] md:mt-10 md:h-[min(82svh,150vw)]">{portrait}</div>}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.4 }}
        className="gutter relative z-30 flex items-end justify-between border-t border-line bg-bg/60 py-4 font-mono text-[11px] tracking-[0.2em] text-muted uppercase backdrop-blur-md"
      >
        <button type="button" onClick={() => scrollTo('#about')} className="flex items-center gap-3 uppercase">
          <span className="relative h-8 w-px overflow-hidden bg-line">
            <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-accent" />
          </span>
          Scroll to explore
        </button>
        <span className="hidden md:block">Building dreams since 2010</span>
        <LocalTime />
      </motion.div>
    </section>
  );
}
