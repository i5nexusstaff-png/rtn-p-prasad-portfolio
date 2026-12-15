import { useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { awards, showcase, type Showpiece } from '../../data/awards';
import { useDesktop, useMedia } from '../../hooks/useMedia';
import { useSmoothScroll } from '../../hooks/smoothScroll';
import { useOverlays } from '../Overlays';
import { EASE } from '../ui/motion';

const N = showcase.length;
/** Scroll distance per award, in svh: enough to rest on each one without making the section endless. */
const STEP = 55;
/** The same on phones and tablets, where a flick of the thumb covers less of the page. */
const STEP_COMPACT = 42;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function useOpenPiece() {
  const { openGallery } = useOverlays();
  return (p: Showpiece) => {
    const award = awards.find((a) => a.id === p.award);
    const photos = award?.photos.length ? award.photos : [{ src: p.src, alt: p.alt }];
    const start = Math.max(0, photos.findIndex((ph) => ph.src === p.src));
    openGallery(photos, start);
  };
}

/** Gold dust: a few slow sparks drifting upward through the light. */
function Dust() {
  const sparks = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        size: 2 + ((i * 7) % 5),
        dur: 9 + ((i * 13) % 9),
        delay: -((i * 1.7) % 14),
        dx: `${((i * 29) % 80) - 40}px`,
      })),
    [],
  );
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {sparks.map((s, i) => (
        <span key={i} className="dust" style={{ left: s.left, width: s.size, height: s.size, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s`, ['--dx' as string]: s.dx }} />
      ))}
    </div>
  );
}

/** One award on the stage. Its place, angle, depth and light all follow the scroll position `f`. */
function Piece({ p, i, f, active, compact, onSelect }: { p: Showpiece; i: number; f: MotionValue<number>; active: boolean; compact: boolean; onSelect: () => void }) {
  const x = useTransform(f, (v) => {
    const o = i - v;
    const near = clamp(o, -1, 1) * (compact ? 50 : 31);
    const far = Math.sign(o) * Math.max(0, Math.abs(o) - 1) * 12;
    return `${near + far}vw`;
  });
  const rotateY = useTransform(f, (v) => clamp(i - v, -1, 1) * -52);
  const z = useTransform(f, (v) => -Math.min(Math.abs(i - v), 2.5) * 280);
  const scale = useTransform(f, (v) => 1 - Math.min(Math.abs(i - v), 2) * 0.06);
  const opacity = useTransform(f, (v) => clamp(1 - (Math.abs(i - v) - 1.7) * 0.9, 0, 1));
  // pieces out of sight are not painted at all, which keeps phones smooth
  const visibility = useTransform(opacity, (o) => (o === 0 ? 'hidden' : 'visible'));
  const dim = useTransform(f, (v) => Math.min(Math.abs(i - v), 1) * 0.6);
  const zIndex = useTransform(f, (v) => 50 - Math.round(Math.abs(i - v) * 10));
  // a band of light sweeps across each piece as it turns to face the viewer
  const sheen = useTransform(f, (v) => `${(i - v) * -260}%`);

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      data-cursor={active ? 'view' : undefined}
      aria-label={active ? `Open ${p.kind.toLowerCase()}: ${p.title}, ${p.by}` : `Show ${p.title}`}
      tabIndex={active ? 0 : -1}
      className={`absolute left-1/2 block -translate-x-1/2 ${compact ? 'top-[calc(50%-84px)] -translate-y-1/2' : 'top-1/2 -translate-y-[64%]'}`}
      style={{ x, rotateY, z, scale, opacity, visibility, zIndex, transformStyle: 'preserve-3d' }}
    >
      <div
        className="award-reflect relative overflow-hidden rounded-[14px] bg-[#111] shadow-[0_50px_90px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/15"
        style={{ width: compact ? `min(calc(min(44svh, 100svh - 350px) * ${p.ratio}), 76vw, 560px)` : `min(calc(50svh * ${p.ratio}), 36vw)`, aspectRatio: String(p.ratio) }}
      >
        <img src={p.src} alt={p.alt} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover select-none" />
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent mix-blend-overlay" style={{ x: sheen }} />
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dim }} />
      </div>
    </motion.button>
  );
}

function Caption({ p, i }: { p: Showpiece; i: number }) {
  const line = (delay: number) => ({
    initial: { y: '110%' },
    animate: { y: '0%', transition: { duration: 0.8, delay, ease: EASE } },
  });
  return (
    <div key={p.id}>
      <div className="overflow-hidden">
        <motion.p {...line(0)} className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-muted uppercase">
          <span className="rounded-full border border-accent/50 px-2.5 py-1 text-accent-text">{p.kind}</span>
          {String(i + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
        </motion.p>
      </div>
      <div className="mt-4 -mb-[0.12em] overflow-hidden pb-[0.2em]">
        <motion.h3 {...line(0.05)} className="text-[clamp(1.8rem,2.8vw,3rem)] leading-[1.02] font-semibold tracking-[-0.02em]">
          {p.title}
        </motion.h3>
      </div>
      <div className="overflow-hidden">
        <motion.p {...line(0.1)} className="mt-2 font-serif text-xl text-accent-text italic">
          {p.by}
        </motion.p>
      </div>
      <div className="overflow-hidden">
        <motion.p {...line(0.15)} className="mt-2 pr-16 text-sm text-muted max-lg:[@media(max-height:640px)]:hidden lg:mt-3 lg:pr-0">
          {p.honouree} · {p.when}
        </motion.p>
      </div>
    </div>
  );
}

/**
 * A pinned stage. Scrolling turns the awards past the viewer one by one, like pieces in a vitrine.
 * `compact` is the phone and tablet arrangement: piece above, caption and thumbnails below, and a sideways swipe also turns it.
 */
function Stage({ compact }: { compact: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLUListElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const reduce = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const open = useOpenPiece();
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  const raw = useTransform(scrollYProgress, [0.04, 0.96], [0, N - 1], { clamp: true });
  const smooth = useSpring(raw, { stiffness: 90, damping: 22, mass: 0.6 });
  const f = reduce ? raw : smooth;
  const [active, setActive] = useState(0);
  useMotionValueEvent(f, 'change', (v) => setActive(clamp(Math.round(v), 0, N - 1)));
  const thumb = compact ? 40 : 46;
  const bar = useTransform(scrollYProgress, [0.04, 0.96], [0, 1], { clamp: true });

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    scrollTo(top + run * (0.04 + (i / (N - 1)) * 0.92));
  };

  // keep the current thumbnail in view where the rail is wider than the screen
  useEffect(() => {
    const el = rail.current;
    const item = el?.children[active] as HTMLElement | undefined;
    if (!compact || !el || !item) return;
    el.scrollTo({ left: item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  }, [active, compact, reduce]);

  const onTouchStart = (e: TouchEvent) => {
    touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  };
  const onTouchEnd = (e: TouchEvent) => {
    const from = touch.current;
    touch.current = null;
    if (!from) return;
    const dx = e.changedTouches[0].clientX - from.x;
    const dy = e.changedTouches[0].clientY - from.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(clamp(active + (dx < 0 ? 1 : -1), 0, N - 1));
  };

  return (
    <div ref={track} className="relative" style={{ height: `${N * (compact ? STEP_COMPACT : STEP) + 40}svh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* stage lighting */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'conic-gradient(from 180deg at 50% -8%, transparent 162deg, var(--glow) 176deg, rgba(240,222,212,0.14) 180deg, var(--glow) 184deg, transparent 198deg)' }} />
        <div aria-hidden="true" className="pointer-events-none absolute top-[38%] left-1/2 h-[70svh] w-[70svh] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }} />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[6%] left-1/2 h-24 w-[60vw] -translate-x-1/2 rounded-[50%] opacity-70 blur-2xl" style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }} />
        <Dust />

        {/* the pulse that answers each new piece */}
        <motion.span
          key={active}
          aria-hidden="true"
          className="pointer-events-none absolute top-[38%] left-1/2 h-[46svh] w-[46svh] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/40"
          initial={{ scale: 0.7, opacity: 0.8 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1.4, ease: EASE }}
        />

        {/* the big index */}
        <div aria-hidden="true" className={`pointer-events-none absolute right-[4.5vw] text-right ${compact ? 'top-[88px]' : 'top-24'}`}>
          <motion.span
            key={active}
            className="text-outline block font-display text-[clamp(5.5rem,14vw,14rem)] leading-[0.8] font-medium"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            {String(active + 1).padStart(2, '0')}
          </motion.span>
        </div>

        <div className="absolute inset-0" style={{ perspective: compact ? 1000 : 1500, touchAction: compact ? 'pan-y' : undefined }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {showcase.map((p, i) => (
            <Piece key={p.id} p={p} i={i} f={f} active={i === active} compact={compact} onSelect={() => (i === active ? open(p) : goTo(i))} />
          ))}
        </div>

        {/* caption, rail */}
        <div className="gutter pointer-events-none absolute inset-x-0 bottom-0 z-[60] flex flex-col gap-4 pb-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pb-10">
          <div className="pointer-events-auto relative max-w-[34rem]" aria-live="polite">
            {/* keyed, with no exit animation: waiting on one left the caption stuck on an old award after fast scrolling */}
            <Caption key={showcase[active].id} p={showcase[active]} i={active} />
            <button type="button" onClick={() => open(showcase[active])} className="group absolute top-0 right-0 inline-flex min-h-[44px] -translate-y-[10px] items-center gap-2 rounded-full border border-line bg-bg/70 px-4 text-sm backdrop-blur transition-colors hover:border-accent lg:static lg:mt-6 lg:min-h-0 lg:translate-y-0 lg:bg-transparent lg:py-2 lg:backdrop-blur-none">
              <Maximize2 size={14} aria-hidden="true" className="transition-transform duration-500 group-hover:scale-125" /> {compact ? 'View' : 'View full size'}
            </button>
          </div>
          <div className="pointer-events-auto mr-[68px] min-w-0 lg:mr-20 lg:shrink-0">
            <ul ref={rail} className="no-scrollbar relative flex items-end gap-2 overflow-x-auto px-0.5 pt-2.5 pb-0.5 lg:overflow-visible lg:p-0" aria-label="Awards">
              {showcase.map((p, i) => (
                <li key={p.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${p.title}`}
                    aria-current={i === active ? 'true' : undefined}
                    className={`block overflow-hidden rounded-lg ring-2 transition-all duration-500 ${i === active ? '-translate-y-2 ring-accent' : 'opacity-50 ring-transparent hover:opacity-90'}`}
                    style={{ height: thumb, width: thumb * Math.min(1.45, Math.max(0.6, p.ratio)) }}
                  >
                    <img src={p.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-3 h-px w-full bg-line lg:mt-4">
              <motion.div className="hand-stripe h-px origin-left" style={{ scaleX: bar }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Very short screens (a phone on its side), where the stage has no room: a swipeable shelf instead. */
function Shelf() {
  const open = useOpenPiece();
  return (
    <div className="no-scrollbar -mx-[clamp(16px,4.5vw,72px)] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(16px,4.5vw,72px)] pt-4 pb-8" style={{ perspective: 1200 }}>
      {showcase.map((p, i) => (
        <motion.button
          key={p.id}
          type="button"
          onClick={() => open(p)}
          className="w-[78vw] max-w-[420px] flex-none snap-center text-left"
          initial={{ opacity: 0, rotateY: 38, x: 60 }}
          whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: EASE, delay: i === 0 ? 0 : 0.05 }}
        >
          <div className="relative grid aspect-[4/5] grid-rows-[minmax(0,1fr)] place-items-center overflow-hidden rounded-[24px] border border-line bg-surface p-5" style={{ background: 'radial-gradient(70% 60% at 50% 30%, var(--glow), transparent), var(--surface)' }}>
            <img src={p.src} alt={p.alt} loading="lazy" className="max-h-full max-w-full rounded-lg object-contain shadow-[0_30px_60px_-25px_rgba(0,0,0,0.8)]" />
            <span className="absolute top-4 left-4 rounded-full bg-bg/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-accent-text uppercase backdrop-blur">{p.kind}</span>
          </div>
          <p className="mt-4 text-xl leading-tight font-semibold tracking-[-0.01em]">{p.title}</p>
          <p className="mt-1 font-serif text-accent-text italic">{p.by}</p>
          <p className="mt-1 text-sm text-muted">{p.when}</p>
        </motion.button>
      ))}
    </div>
  );
}

export default function AwardShowcase() {
  const desktop = useDesktop();
  const short = useMedia('(max-height: 520px)');
  if (desktop || !short) return <Stage compact={!desktop} />;
  return (
    <div className="gutter mt-12">
      <Shelf />
    </div>
  );
}
