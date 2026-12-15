import { Fragment, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';

export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/** Pulls its child toward the cursor while hovered, then springs back. */
export function Magnetic({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Fades and lifts its children into view once. */
export function Reveal({ children, delay = 0, y = 32, className = '', as = 'div' }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'li' | 'p' }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

/**
 * Headline whose words rise out of a mask, staggered, when scrolled into view.
 * Wrap words in underscores to set them as gilded italic accents: "Eight companies. _One promise._"
 */
export function SplitWords({ text, className = '', delay = 0, stagger = 0.06, as = 'h2' }: { text: string; className?: string; delay?: number; stagger?: number; as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const Tag = as;
  let gilded = false;
  const words = text.split(' ').map((raw) => {
    const opens = raw.startsWith('_');
    const closes = raw.endsWith('_') && raw.length > 1;
    if (opens) gilded = true;
    const word = { w: raw.replace(/^_|_$/g, ''), gilded };
    if (closes) gilded = false;
    return word;
  });
  const label = words.map((x) => x.w).join(' ');
  return (
    <Tag ref={ref as never} className={className} aria-label={label}>
      {words.map(({ w, gilded: g }, i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="-mt-[0.1em] -mb-[0.14em] inline-block overflow-hidden pt-[0.1em] pb-[0.22em] align-bottom">
            <motion.span
              className={`inline-block will-change-transform ${g ? 'gilded font-serif font-medium italic' : ''}`}
              initial={{ y: '110%', rotate: 4 }}
              animate={inView ? { y: '0%', rotate: 0 } : {}}
              transition={{ duration: 1.1, delay: delay + i * stagger, ease: EASE }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  );
}

function ScrollWord({ word, progress, range, className = '' }: { word: string; progress: MotionValue<number>; range: [number, number]; className?: string }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <>
      <motion.span style={{ opacity, y }} className={`inline-block ${className}`}>
        {word}
      </motion.span>{' '}
    </>
  );
}

/** Paragraph that "reads itself": each word brightens as you scroll through it. */
export function ScrollWords({ text, className = '', highlight = [] }: { text: string; className?: string; highlight?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(' ');
  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          const hot = highlight.some((h) => w.toLowerCase().includes(h.toLowerCase()));
          return (
            <ScrollWord key={i} word={w} progress={scrollYProgress} range={[start, end]} className={hot ? 'gilded font-serif text-[1.14em] leading-none italic' : ''} />
          );
        })}
      </span>
    </p>
  );
}

/** Counts up from 0 when scrolled into view. */
export function Counter({ to, suffix = '', className = '' }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 2.2, ease: EASE, onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {v.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

/** "01 — The Founder" style label with a drawn hairline. */
export function SectionLabel({ index, children, className = '' }: { index: string; children: ReactNode; className?: string }) {
  return (
    <Reveal className={`flex items-center gap-4 font-mono text-[11px] tracking-[0.24em] text-muted uppercase ${className}`} y={14}>
      <span className="gilded font-serif text-[1.35rem] leading-none tracking-normal normal-case">{index}</span>
      <motion.span
        className="h-px w-12 origin-left bg-gradient-to-r from-[#c9a08c] to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
      />
      <span>{children}</span>
      <span aria-hidden="true" className="h-[5px] w-[5px] rotate-45 bg-[#c9a08c]" />
    </Reveal>
  );
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#*+—';

/** Decodes its text from random glyphs when scrolled into view, and again on hover. */
export function Scramble({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [out, setOut] = useState(text);
  const raf = useRef(0);
  const run = useCallback(() => {
    if (reduce) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 750);
      const reveal = Math.floor(p * text.length);
      setOut(
        text
          .split('')
          .map((c, i) => (i < reveal || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      );
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [text, reduce]);
  useEffect(() => {
    if (inView) run();
  }, [inView, run]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return (
    <span ref={ref} className={className} onPointerEnter={run} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}

/** Lazy image that fades in once loaded. External photos are requested without a referrer. */
export function Img({ src, alt, className = '', style, eager = false, fallback }: { src: string; alt: string; className?: string; style?: CSSProperties; eager?: boolean; fallback?: string }) {
  const [loaded, setLoaded] = useState(false);
  const [current, setCurrent] = useState(src);
  useEffect(() => setCurrent(src), [src]);
  // YouTube answers a missing size with a 120×90 grey placeholder rather than an error: treat that as missing too
  const tryFallback = () => {
    if (fallback && current !== fallback) setCurrent(fallback);
    else setLoaded(true);
  };
  return (
    <img
      src={current}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={(e) => (fallback && e.currentTarget.naturalWidth <= 120 ? tryFallback() : setLoaded(true))}
      onError={tryFallback}
      className={`transition-[opacity,filter] duration-1000 ${loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'} ${className}`}
      style={style}
    />
  );
}

/** Image that wipes open with a clip-path and drifts with scroll (parallax). */
export function ParallaxImage({ src, alt, className = '', amount = 12, rounded = 'rounded-[28px]', eager = false }: { src: string; alt: string; className?: string; amount?: number; rounded?: string; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${reduce ? 0 : amount}%`, `${reduce ? 0 : amount}%`]);
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden bg-surface-2 ${rounded} ${className}`}
      initial={{ clipPath: 'inset(18% 10% 18% 10% round 28px)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.4, ease: EASE_IN_OUT }}
    >
      <motion.div className="absolute inset-[-14%_0]" style={{ y }}>
        <Img src={src} alt={alt} eager={eager} className="h-full w-full object-cover" />
      </motion.div>
    </motion.div>
  );
}

/** Card that tilts toward the pointer in 3D, with a moving sheen. */
export function Tilt({ children, className = '', max = 8, glare = true }: { children: ReactNode; className?: string; max?: number; glare?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 160, damping: 18 });
  const ry = useSpring(0, { stiffness: 160, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const sheen = useTransform([gx, gy] as MotionValue<number>[], ([x, y]) => `radial-gradient(420px circle at ${x}% ${y}%, var(--glow), transparent 60%)`);
  return (
    <motion.div
      ref={ref}
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * max * 2);
        rx.set(-(py - 0.5) * max * 2);
        gx.set(px * 100);
        gy.set(py * 100);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
      {glare && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: sheen }} />}
    </motion.div>
  );
}
