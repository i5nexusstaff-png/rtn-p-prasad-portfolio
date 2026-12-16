import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Download, MapPin, X } from 'lucide-react';
import { verifiedStats } from '../../data/company';
import { completedArchive, projects, type Project } from '../../data/projects';
import { useScrollLock } from '../../hooks/smoothScroll';
import { useDesktop } from '../../hooks/useMedia';
import { useOverlays } from '../Overlays';
import { EASE, Img, Reveal, SectionLabel, SplitWords } from '../ui/motion';
import VelocityMarquee from '../ui/VelocityMarquee';

const showcase = projects.filter((p) => p.image && p.status !== 'completed');
/** The group's own figure, shared with the "By the numbers" section; the archive below names only some of them. */
const completedStat = verifiedStats.find((s) => s.label === 'completed projects');
const COMPLETED = completedStat ? `${completedStat.value}${completedStat.suffix}` : `${completedArchive.length}+`;
const STATUS: Record<Project['status'], string> = { ongoing: 'Now selling', upcoming: 'Upcoming', completed: 'Completed' };

function ProjectCard({ p, i, onOpen }: { p: Project; i: number; onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      data-cursor="view"
      aria-label={`${p.name}, ${p.location}. Open project details`}
      className="group relative block w-[78vw] shrink-0 snap-start text-left sm:w-[46vw] lg:w-[30vw] xl:w-[26vw]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px -10% 0px 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay: (i % 4) * 0.06 }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-surface-2">
        {/* a gold hairline frame that draws in on hover, like a gallery mount */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-3 z-20 scale-[1.04] rounded-[20px] border border-[#e6c9ba]/0 transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-100 group-hover:border-[#e6c9ba]/70 group-focus-visible:scale-100 group-focus-visible:border-[#e6c9ba]/70" />
        <Img src={p.image!} alt={`${p.name}, ${p.location}`} className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        <div className="absolute top-4 right-4 left-4 flex items-start justify-between gap-2">
          <span className={`rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase ${p.status === 'upcoming' ? 'bg-sky text-[#15110f]' : 'bg-accent text-on-accent'}`}>
            {STATUS[p.status]}
          </span>
          {p.flagship && <span className="rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#51413b] uppercase">Flagship</span>}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
          <p className="font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase">{p.categories.join(' · ')}</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-[-0.01em] md:text-[2rem]">{p.name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-white/75">
            <MapPin size={13} aria-hidden="true" /> {p.location}
          </p>
          <span className="mt-4 inline-flex translate-y-3 items-center gap-2 text-sm font-medium opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View project <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
      <span className="mt-3 block font-mono text-xs text-faint">{String(i + 1).padStart(2, '0')}</span>
    </motion.button>
  );
}

function ProjectSheet({ p, onClose }: { p: Project; onClose: () => void }) {
  useScrollLock(true);
  const { openGallery } = useOverlays();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const photos = [p.image!, ...(p.gallery ?? [])].map((src) => ({ src, alt: `${p.name}, ${p.location}` }));

  return (
    <motion.div className="fixed inset-0 z-[110]" role="dialog" aria-modal="true" aria-label={p.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        data-lenis-prevent
        className="absolute top-0 right-0 bottom-0 w-full max-w-[640px] overflow-y-auto bg-bg shadow-[var(--shadow)]"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Img src={p.image!} alt={`${p.name}, ${p.location}`} eager className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-black/30" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            data-cursor="close"
            className="absolute top-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-black/50 text-white backdrop-blur-md transition hover:bg-accent hover:text-[#51413b]"
          >
            <X size={18} />
          </button>
        </div>
        <div className="-mt-16 px-6 pb-12 md:px-10">
          <div className="relative flex items-center gap-3">
            {p.logo && (
              <span className="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-lg">
                <img src={p.logo} alt="" referrerPolicy="no-referrer" className="max-h-full max-w-full object-contain" />
              </span>
            )}
            <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-on-accent uppercase">{STATUS[p.status]}</span>
          </div>
          <h3 className="mt-5 text-5xl font-semibold tracking-[-0.02em] md:text-6xl">{p.name}</h3>
          <p className="mt-2 flex items-center gap-2 text-muted">
            <MapPin size={15} aria-hidden="true" /> {p.location}
          </p>
          {p.overview && <p className="mt-6 text-[15px] md:text-[17px] leading-relaxed">{p.overview}</p>}

          {p.highlights && (
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {p.highlights.map((h) => (
                <div key={h.label} className="bg-surface p-4">
                  <dt className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">{h.label}</dt>
                  <dd className="mt-1 font-medium">{h.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {p.amenities && (
            <>
              <p className="mt-8 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Amenities</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.amenities.map((a) => (
                  <li key={a} className="rounded-full border border-line px-3 py-1.5 text-sm">
                    {a}
                  </li>
                ))}
              </ul>
            </>
          )}

          {photos.length > 1 && (
            <div className="mt-8 grid grid-cols-3 gap-2">
              {photos.slice(1, 7).map((ph, k) => (
                <button key={ph.src} type="button" data-cursor="view" onClick={() => openGallery(photos, k + 1)} className="aspect-square overflow-hidden rounded-xl">
                  <Img src={ph.src} alt={ph.alt} className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
                </button>
              ))}
            </div>
          )}

          <div className="mt-10 flex flex-wrap gap-3">
            {p.officialUrl && (
              <a href={p.officialUrl} target="_blank" rel="noreferrer" className="sheen inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent">
                Official project page <ArrowUpRight size={14} />
              </a>
            )}
            {p.brochure && (
              <a href={p.brochure} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent">
                Brochure <Download size={14} />
              </a>
            )}
            {p.map && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${p.map.lat},${p.map.lng}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent"
              >
                Directions <MapPin size={14} />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const desktop = useDesktop();
  const reduce = useReducedMotion();
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [open, setOpen] = useState<Project | null>(null);

  useLayoutEffect(() => {
    if (!desktop || !track.current) return;
    const measure = () => setDistance(Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [desktop]);

  const { scrollYProgress } = useScroll({ target: pin, offset: ['start start', 'end end'] });
  const x = useSpring(
    useTransform(scrollYProgress, (v) => -v * distance),
    { stiffness: 140, damping: 30, mass: 0.4 },
  );
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const horizontal = desktop && !reduce;

  const intro = (
    <div className="flex w-[86vw] shrink-0 flex-col justify-between gap-8 pr-6 sm:w-[60vw] lg:w-[34vw] lg:pr-16">
      <div>
        <SectionLabel index="04">Signature Projects</SectionLabel>
        <SplitWords as="h2" text="Addresses people are proud to call _home._" className="mt-8 text-[clamp(2.5rem,4.6vw,4.8rem)] leading-[0.95] font-semibold tracking-[-0.025em]" />
        <span id="projects-title" className="sr-only">
          Projects
        </span>
      </div>
      <Reveal delay={0.2} className="mt-8 max-w-[40ch] text-muted lg:mt-0">
        <p>
          DTCP / CMDA and RERA-approved plots, villas, apartments and farmland from ECR and OMR to Oragadam and Maduranthakam. {showcase.length} featured communities, and{' '}
          {COMPLETED} completed.
        </p>
        {horizontal && <p className="mt-6 font-mono text-[11px] tracking-[0.2em] text-faint uppercase">Keep scrolling →</p>}
      </Reveal>
    </div>
  );

  const cards = showcase.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} onOpen={() => setOpen(p)} />);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative">
      {horizontal ? (
        <div ref={pin} className="relative" style={{ height: `calc(100svh + ${distance}px)` }}>
          <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
            <motion.div ref={track} style={{ x }} className="gutter flex w-max items-stretch gap-6 pt-16">
              {intro}
              {cards}
              <div className="w-[8vw] shrink-0" />
            </motion.div>
            <div className="gutter mt-8">
              <div className="h-px w-full bg-line">
                <motion.div className="h-px bg-accent" style={{ width: bar }} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-24">
          <div className="gutter">{intro}</div>
          <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 sm:scroll-px-[4.5vw] sm:px-[4.5vw]">{cards}</div>
        </div>
      )}

      <div className="border-y border-line py-6" aria-label="Completed projects">
        <VelocityMarquee baseSpeed={1.6}>
          {completedArchive.map((c) => (
            <span key={c.name} className="flex items-center gap-4 pr-10 text-lg text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
              <span className="text-fg">{c.name}</span>
              {c.location && <span className="text-faint">{c.location}</span>}
            </span>
          ))}
        </VelocityMarquee>
      </div>

      <AnimatePresence>{open && <ProjectSheet key={open.slug} p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
