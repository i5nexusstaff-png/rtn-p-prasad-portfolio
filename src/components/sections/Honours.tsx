import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { awards, local, type Award } from '../../data/awards';
import { H } from '../../data/company';
import { useDesktop, useFinePointer } from '../../hooks/useMedia';
import { useOverlays } from '../Overlays';
import { EASE, Img, Reveal, SectionLabel, SplitWords } from '../ui/motion';
import AwardShowcase from './AwardShowcase';

type Shot = { src: string; alt: string; title: string; meta: string; tall?: boolean };

/** The supplied event photos and picks from the i5housing.com gallery, arranged in three columns that drift at different speeds. */
const SHOTS: Shot[][] = [
  [
    { src: local('trailblazers-2026'), alt: 'Rtn. P. Prasad receiving the Trailblazers Tamil Nadu 2026 honour', title: 'Trailblazers Tamil Nadu', meta: 'The Times of India · 2026' },
    { src: local('news18-2022-trophy'), alt: 'Rtn. P. Prasad with the News18 Property Awards 2022 trophy', title: 'News18 Property Awards', meta: 'News18 Tamil Nadu · 2022', tall: true },
    { src: local('trendsetters-frame'), alt: 'Rtn. P. Prasad receiving the Trendsetters of Tamil Nadu frame', title: 'Trendsetters of Tamil Nadu', meta: 'The Times of India' },
    { src: local('times-business-2026'), alt: 'Rtn. P. Prasad at the Times Business Awards Chennai 2026', title: 'Times Business Awards', meta: 'Chennai · 2026' },
    { src: H('/images/times_emerging_6.jpg'), alt: 'Rtn. P. Prasad receiving the Times Emerging Icons frame', title: 'Times Emerging Icons', meta: 'The Times of India · 2019' },
    { src: H('/images/news18_2022_4.jpg'), alt: 'Award winners on stage at the News18 Tamil Nadu Property Awards 2022', title: 'With the winners', meta: 'News18 Property Awards · 2022' },
  ],
  [
    { src: local('times-business-2026-award'), alt: 'Rtn. P. Prasad receiving the Times Business Awards Chennai 2026 trophy', title: 'Affordable Housing Project of 2026', meta: 'Times Business Awards Chennai' },
    { src: local('trendsetters-2024'), alt: 'Rtn. P. Prasad receiving the Trendsetters 2024 honour', title: 'Trendsetters 2024', meta: 'The Times of India' },
    { src: local('news18-2022-speech'), alt: 'Rtn. P. Prasad addressing the News18 Property Awards 2022', title: 'Acceptance address', meta: 'News18 Property Awards · 2022', tall: true },
    { src: local('trendsetters-group'), alt: 'Honourees on stage at Trendsetters of Tamil Nadu', title: 'Among the Trendsetters', meta: 'The Times of India' },
    { src: H('/images/news18_2022_3.jpg'), alt: 'Rtn. P. Prasad receiving the News18 Property Awards 2022 trophy', title: 'Receiving the trophy', meta: 'News18 Property Awards · 2022' },
    { src: H('/images/times_emerging_2.jpg'), alt: 'Rtn. P. Prasad with colleagues and the Times Emerging Icons frame', title: 'A shared honour', meta: 'Times Emerging Icons · 2019' },
  ],
  [
    { src: local('trailblazers-2026-honour'), alt: 'Rtn. P. Prasad with the Trailblazers Tamil Nadu 2026 certificate and memento', title: 'Token of honour', meta: 'Trailblazers Tamil Nadu · 2026', tall: true },
    { src: local('news18-2022-stage'), alt: 'Rtn. P. Prasad receiving the News18 Tamil Nadu Property Award 2022', title: 'Property Award 2022', meta: 'News18 Tamil Nadu' },
    { src: local('trendsetters-stage'), alt: 'Rtn. P. Prasad on stage at Trendsetters of Tamil Nadu', title: 'On stage', meta: 'Trendsetters of Tamil Nadu' },
    { src: local('news18-2022-address'), alt: 'Rtn. P. Prasad speaking at the News18 Property Awards 2022', title: 'In his words', meta: 'News18 Property Awards · 2022' },
    { src: H('/images/trend_setter_4.jpg'), alt: 'Rtn. P. Prasad being congratulated on stage at Trendsetters of Tamil Nadu', title: 'A handshake on stage', meta: 'Trendsetters of Tamil Nadu' },
    { src: H('/images/times_emerging_7.jpg'), alt: 'Honourees with their frames at Times Emerging Icons', title: 'The Emerging Icons', meta: 'The Times of India · 2019' },
  ],
];
const ALL = SHOTS.flat();

function Column({ shots, y, offset }: { shots: Shot[]; y: MotionValue<string>; offset: number }) {
  const { openGallery } = useOverlays();
  return (
    <motion.div style={{ y }} className="flex flex-col gap-3 sm:gap-5">
      {shots.map((s) => {
        const index = ALL.indexOf(s);
        return (
          <motion.button
            key={s.src}
            type="button"
            data-cursor="view"
            onClick={() => openGallery(ALL.map(({ src, alt }) => ({ src, alt })), index)}
            className="group relative block overflow-hidden rounded-[16px] bg-surface-2 text-left sm:rounded-[24px]"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 1.1, ease: EASE, delay: offset }}
          >
            <div className={s.tall ? 'aspect-[4/5]' : 'aspect-[3/2]'}>
              <Img src={s.src} alt={s.alt} className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.07]" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 translate-y-2 p-3 text-white transition-transform sm:p-5 duration-500 group-hover:translate-y-0">
              <p className="hidden font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase sm:block">{s.meta}</p>
              <p className="mt-1 text-[13px] leading-tight font-semibold tracking-[-0.02em] sm:text-lg">{s.title}</p>
            </div>
          </motion.button>
        );
      })}
    </motion.div>
  );
}

function ParallaxGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const a = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['4%', '-9%']);
  const b = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-5%', '2%']);
  const c = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['6%', '-12%']);
  const still = useTransform(scrollYProgress, () => '0%');
  const desktop = useDesktop();
  return (
    <div ref={ref} className="mt-6 overflow-hidden py-10 lg:py-16">
      {desktop ? (
        <div className="grid grid-cols-3 gap-5">
          <Column shots={SHOTS[0]} y={a} offset={0} />
          <Column shots={SHOTS[1]} y={b} offset={0.1} />
          <Column shots={SHOTS[2]} y={c} offset={0.2} />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          <Column shots={ALL.filter((_, i) => i % 2 === 0)} y={still} offset={0} />
          <Column shots={ALL.filter((_, i) => i % 2 === 1)} y={still} offset={0.1} />
        </div>
      )}
    </div>
  );
}

/** Award list; on desktop a photo of the award follows the cursor. */
function AwardList() {
  const fine = useFinePointer();
  const { openGallery, openVideo } = useOverlays();
  const [hover, setHover] = useState<Award | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });
  const rot = useSpring(0, { stiffness: 120, damping: 14 });
  const last = useRef(0);

  return (
    <div
      className="relative mt-16 md:mt-24"
      onPointerMove={(e) => {
        if (!fine) return;
        x.set(e.clientX);
        y.set(e.clientY);
        rot.set(Math.max(-12, Math.min(12, (e.clientX - last.current) * 0.6)));
        last.current = e.clientX;
      }}
      onPointerLeave={() => setHover(null)}
    >
      <ul className="border-t border-line">
        {awards.map((a, i) => {
          return (
            <motion.li
              key={a.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.9, delay: i * 0.05, ease: EASE }}
              className="flex items-center gap-3 border-b border-line"
              onPointerEnter={() => setHover(a.photos.length ? a : null)}
            >
              <button
                type="button"
                data-cursor={a.photos.length ? 'view' : a.video ? 'play' : undefined}
                onClick={() => (a.photos.length ? openGallery(a.photos, 0) : a.video ? openVideo({ id: a.video, title: `${a.title} ${a.year}` }) : undefined)}
                aria-label={`${a.title}${a.organisation !== a.title ? `, ${a.organisation}` : ''}, ${a.year}. ${a.photos.length ? `${a.photos.length} photos` : 'Watch video'}`}
                className="group grid flex-1 grid-cols-[3.4rem_1fr_auto] items-center gap-3 py-5 text-left sm:grid-cols-[4.5rem_1fr_auto] sm:gap-4 sm:py-6 md:grid-cols-[7rem_1.3fr_1fr_auto] md:py-8"
              >
                <span className="font-mono text-xs text-accent-text sm:text-sm">{a.year}</span>
                <span className="relative">
                  <span className="block font-display text-[clamp(1.3rem,3.4vw,3rem)] leading-tight font-semibold transition-transform duration-500 group-hover:translate-x-3">{a.title}</span>
                  {a.organisation !== a.title && <span className="mt-1 block text-sm text-muted md:hidden">{a.organisation}</span>}
                </span>
                <span className="hidden text-muted md:block">
                  {a.organisation !== a.title && a.organisation}
                  <span className="block text-sm text-faint">{a.recipient}</span>
                </span>
                <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full border border-line transition-all sm:h-11 sm:w-11 duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                  <ArrowUpRight size={16} />
                </span>
              </button>
              {a.video && a.photos.length > 0 && (
                <button
                  type="button"
                  aria-label={`Watch the ${a.title} video`}
                  data-cursor="play"
                  onClick={() => openVideo({ id: a.video!, title: `${a.title} ${a.year}` })}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-accent sm:h-11 sm:w-11 hover:bg-accent hover:text-on-accent"
                >
                  <Play size={14} fill="currentColor" />
                </button>
              )}
            </motion.li>
          );
        })}
      </ul>

      {fine && (
        <motion.div aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[60]" style={{ x: sx, y: sy, rotate: rot }}>
          <AnimatePresence mode="popLayout">
            {hover && (
              <motion.div
                key={hover.id}
                className="h-[220px] w-[300px] -translate-x-1/2 -translate-y-[115%] overflow-hidden rounded-2xl shadow-[var(--shadow)] ring-1 ring-white/10"
                initial={{ opacity: 0, scale: 0.6, clipPath: 'inset(50% 50% 50% 50% round 16px)' }}
                animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <img src={hover.photos[0].src} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

export default function Honours() {
  return (
    <section id="honours" aria-labelledby="honours-title" className="espresso relative py-28 md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60vh]" style={{ background: 'radial-gradient(50% 60% at 50% 0%, var(--glow), transparent 70%)' }} />
      <div className="gutter grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <SectionLabel index="05">Hall of Honours</SectionLabel>
          <SplitWords as="h2" text="Recognised on Tamil Nadu’s _biggest stages._" className="mt-8 text-[clamp(2.7rem,6.8vw,6.4rem)] leading-[0.95] font-semibold tracking-[-0.025em]" />
          <span id="honours-title" className="sr-only">
            Awards and honours
          </span>
        </div>
        <Reveal delay={0.2}>
          <p className="max-w-[44ch] text-muted">
            From the Emerging Icon in 2019 to Trailblazers Tamil Nadu in 2026, the honours trace a steady climb, presented by The Times of India, News18, the Times Business Awards, Realty Express and the Retailers Association of India.
          </p>
          <div className="mt-6 flex gap-10">
            <div>
              <p className="font-display text-6xl font-semibold">{awards.length}</p>
              <p className="text-sm text-muted">honours &amp; recognitions</p>
            </div>
            <div>
              <p className="font-display text-6xl font-semibold">
                7<span className="text-accent-text">yrs</span>
              </p>
              <p className="text-sm text-muted">2019 → 2026</p>
            </div>
          </div>
        </Reveal>
      </div>

      <AwardShowcase />

      <div className="gutter">
        <div className="mt-14 flex items-end justify-between gap-6 border-t border-line pt-8 sm:mt-20 sm:pt-10 lg:mt-10">
          <h3 className="text-[clamp(1.8rem,3.4vw,3rem)] leading-none font-semibold tracking-[-0.02em]">
            On stage<span className="gilded font-serif font-medium italic">, receiving them.</span>
          </h3>
          <p className="hidden max-w-[32ch] text-sm text-muted md:block">Moments from the ceremonies. Tap any photo to see it full size.</p>
        </div>
        <ParallaxGallery />
        <AwardList />
      </div>
    </section>
  );
}
