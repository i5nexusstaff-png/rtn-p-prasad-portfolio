import { Fragment, useEffect, useMemo, useState, type PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CalendarClock, Globe2, Video } from 'lucide-react';
import { irHero } from '../../data/investors';
import { useSmoothScroll } from '../../hooks/smoothScroll';
import { EASE, Magnetic } from '../ui/motion';
import SkylineArt from './SkylineArt';
import { btnGhost, btnPrimary, useEnquiry } from './shared';

/** Splits "_accent words_" out of the heading, as SplitWords does, but plays when `ready`. */
function HeroHeading({ text, ready }: { text: string; ready: boolean }) {
  let accent = false;
  const words = text.split(' ').map((raw) => {
    if (raw.startsWith('_')) accent = true;
    const w = { w: raw.replace(/^_|_$/g, ''), accent };
    if (raw.endsWith('_') && raw.length > 1) accent = false;
    return w;
  });
  return (
    <h1 id="ir-hero-title" aria-label={words.map((w) => w.w).join(' ')} className="mt-7 max-w-[15ch] text-[clamp(2.9rem,7.6vw,7.4rem)] leading-[0.98] font-semibold">
      {words.map(({ w, accent: a }, i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="-mt-[0.1em] -mb-[0.16em] inline-block overflow-hidden pt-[0.1em] pb-[0.2em] align-bottom">
            <motion.span
              className={`inline-block ${a ? 'gilded font-serif italic' : ''}`}
              initial={{ y: '110%' }}
              animate={ready ? { y: '0%' } : {}}
              transition={{ duration: 1.1, delay: 0.25 + i * 0.07, ease: EASE }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </h1>
  );
}

const CHENNAI_TZ = 'Asia/Kolkata';
const clock = (tz: string, d: Date) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz }).format(d);
/** Minutes a time zone is ahead of UTC at this moment. */
function offsetMinutes(tz: string, d: Date) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(d).map((p) => [p.type, p.value]));
  const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
  return Math.round((asUtc - Math.floor(d.getTime() / 60000) * 60000) / 60000);
}
function describeGap(mins: number) {
  if (mins === 0) return 'Chennai is on your time';
  const h = Math.floor(Math.abs(mins) / 60);
  const m = Math.abs(mins) % 60;
  const span = `${h ? `${h} h` : ''}${h && m ? ' ' : ''}${m ? `${m} min` : ''}`;
  return `Chennai is ${span} ${mins > 0 ? 'ahead of' : 'behind'} you`;
}

/**
 * The visitor's own time beside Chennai's, worked out in the browser from their time zone, so an
 * overseas investor can see at a glance when to reach the team. Nothing is sent anywhere.
 */
function GlobalDesk({ ready }: { ready: boolean }) {
  const { startEnquiry } = useEnquiry();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(t);
  }, []);
  const local = useMemo(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    const city = tz.split('/').pop()!.replace(/_/g, ' ');
    return { tz, city };
  }, []);
  const same = local.tz === CHENNAI_TZ || local.tz === 'Asia/Calcutta';
  const gap = offsetMinutes(CHENNAI_TZ, now) - offsetMinutes(local.tz, now);

  return (
    <motion.aside
      aria-label="Global Investor Desk"
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 1.1, delay: 1.1, ease: EASE }}
      className="ir-spot relative w-full max-w-[420px] overflow-hidden rounded-[28px] border border-[#ecdfd7] bg-white/85 p-6 shadow-[0_50px_100px_-50px_rgba(81,65,59,0.45)] backdrop-blur-xl md:p-7"
    >
      <span aria-hidden="true" className="ir-goldline absolute inset-x-0 top-0 h-px" />
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-[#9c7260] uppercase">
          <Globe2 size={14} aria-hidden="true" /> Global Investor Desk
        </p>
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="ir-pulse absolute inset-0 rounded-full bg-[#8c6452]" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-[#8c6452]" />
        </span>
      </div>

      {/* two clocks joined by a route */}
      <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div>
          <p className="truncate text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">{same ? 'Your time' : `Your time · ${local.city}`}</p>
          <p className="mt-1 font-display text-[2.4rem] leading-none font-semibold tabular-nums">{clock(local.tz, now)}</p>
        </div>
        <svg viewBox="0 0 80 24" className="h-6 w-16" aria-hidden="true">
          <path id="ir-desk-route" d="M4 18 Q40 -6 76 18" fill="none" stroke="#c9a08c" strokeWidth="1.2" strokeDasharray="2 4" />
          <circle cx="4" cy="18" r="2.5" fill="#c9a08c" />
          <circle cx="76" cy="18" r="2.5" fill="#8c6452" />
          <circle r="2.2" fill="#8c6452">
            <animateMotion dur="2.6s" repeatCount="indefinite">
              <mpath href="#ir-desk-route" />
            </animateMotion>
          </circle>
        </svg>
        <div className="text-right">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Chennai · IST</p>
          <p className="mt-1 font-display text-[2.4rem] leading-none font-semibold text-[#8c6452] tabular-nums">{clock(CHENNAI_TZ, now)}</p>
        </div>
      </div>
      <p className="mt-4 rounded-2xl bg-[#ffffff] px-4 py-2.5 text-center text-[13px] text-muted">{same ? 'You are in India Standard Time' : describeGap(gap)}</p>

      <ul className="mt-5 space-y-2.5 text-[14px]">
        {[
          { icon: Video, text: 'Virtual property presentations' },
          { icon: CalendarClock, text: 'Consultations at a time that suits your time zone' },
          { icon: Globe2, text: 'A dedicated NRI relationship team' },
        ].map((f) => (
          <li key={f.text} className="flex items-center gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#8c6452]/8 text-[#8c6452]">
              <f.icon size={15} aria-hidden="true" />
            </span>
            {f.text}
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => startEnquiry({})} className="group mt-6 inline-flex w-full min-h-12 items-center justify-center gap-2 rounded-full bg-[#51413b] px-6 py-3 text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-[#8c6452]">
        Schedule a consultation
        <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
      </button>
    </motion.aside>
  );
}

export default function InvestorHero({ ready }: { ready: boolean }) {
  const { scrollTo } = useSmoothScroll();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const artY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 120]);
  // the drawing and the light drift a little with the pointer
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  const artX = useTransform(sx, (v) => v * -18);
  const glowX = useTransform(sx, (v) => v * 40);
  const glowY = useTransform(sy, (v) => v * 30);
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const fade = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1, delay: d, ease: EASE } });

  return (
    <section id="ir-top" aria-labelledby="ir-hero-title" onPointerMove={onMove} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#f7f2ef]">
      {/* background: warm light, a fine grid and the drawn township */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {irHero.image ? (
          <img src={irHero.image.src} alt="" className="h-full w-full object-cover" fetchPriority="high" />
        ) : (
          <>
            <motion.div style={{ x: glowX, y: glowY }} className="absolute -top-[20%] right-[-10%] h-[80vh] w-[70vw] rounded-full blur-3xl" >
              <div className="h-full w-full rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(140,100,82,0.13), rgba(201,160,140,0.12) 55%, transparent)' }} />
            </motion.div>
            <div className="absolute bottom-[-30%] left-[-15%] h-[70vh] w-[60vw] rounded-full blur-3xl" style={{ background: 'radial-gradient(closest-side, rgba(201,160,140,0.18), transparent)' }} />
          </>
        )}
        <div className="blueprint absolute inset-0 [--grid:rgba(81,65,59,0.045)] [mask-image:linear-gradient(180deg,#000_30%,transparent_95%)]" />
        <motion.div style={{ y: artY, x: artX }} className="absolute inset-x-[-2%] bottom-0 h-[58%] md:h-[66%]">
          <SkylineArt play={ready} tone="light" className="h-full w-full" />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#f7f2ef_0%,rgba(247,242,239,0.92)_38%,rgba(247,242,239,0.35)_70%,rgba(247,242,239,0.1)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#f7f2ef] to-transparent" />
      </div>

      <div className="gutter relative grid flex-1 items-center gap-12 pt-32 pb-16 md:pt-36 lg:grid-cols-[1.35fr_0.65fr]">
        <div>
          <motion.p {...fade(0.1)} className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-[#9c7260] uppercase">
            <span className="h-px w-10 bg-[#c9a08c]" aria-hidden="true" />
            {irHero.eyebrow}
          </motion.p>
          <HeroHeading text={irHero.heading} ready={ready} />
          <motion.p {...fade(0.7)} className="mt-7 max-w-[46ch] font-display text-[clamp(1.2rem,1.9vw,1.6rem)] leading-snug text-fg">
            {irHero.subheading}
          </motion.p>
          <motion.p {...fade(0.85)} className="mt-4 max-w-[58ch] text-[14px] leading-relaxed text-muted md:text-base">
            {irHero.supporting}
          </motion.p>
          <motion.div {...fade(1)} className="mt-10 flex flex-wrap gap-3">
            <Magnetic strength={0.25}>
              <a
                href="#ir-categories"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#ir-categories', { offset: -20 });
                }}
                className={btnPrimary}
              >
                {irHero.primary}
                <ArrowDown size={16} className="transition-transform duration-500 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </Magnetic>
            <a
              href="#ir-enquiry"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#ir-enquiry', { offset: -20 });
              }}
              className={`${btnGhost} bg-white/70 backdrop-blur-sm`}
            >
              {irHero.secondary}
              <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <GlobalDesk ready={ready} />
        </div>
      </div>

      <motion.dl {...fade(1.2)} className="gutter relative grid grid-cols-3 gap-4 py-6 md:max-w-3xl md:gap-10">
        <span aria-hidden="true" className="ir-goldline absolute inset-x-[clamp(16px,4.5vw,72px)] top-0 h-px opacity-70" />
        {irHero.facts.map((f) => (
          <div key={f.label}>
            <dt className="text-[10px] font-semibold tracking-[0.22em] text-muted uppercase sm:text-[11px]">{f.label}</dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-[#51413b] sm:text-3xl">{f.value}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
