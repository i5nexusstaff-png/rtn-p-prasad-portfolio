import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ventures, type Venture } from '../../data/ventures';
import { I5Mark } from '../ui/I5Logo';
import { EASE, SectionLabel, SplitWords, Tilt } from '../ui/motion';

const DRAW_FROM = { pathLength: 0, opacity: 0 } as never;
const DRAW_TO = { pathLength: 1, opacity: 1 } as never;

/** A logo and one line. The whole tile links to the company's website, when it has one. */
function VentureTile({ d, i }: { d: Venture; i: number }) {
  const Tile = d.website ? 'a' : 'div';
  const link = d.website
    ? {
        href: d.website.href,
        target: '_blank',
        rel: 'noreferrer',
        'data-cursor': 'link',
        'aria-label': `${d.name}: ${d.oneLine} Visit ${d.website.label} (opens in a new tab)`,
      }
    : {};
  return (
    <motion.div
      initial={{ opacity: 0, y: 90, rotateX: 28 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.2, delay: 0.15 + (i % 4) * 0.12, ease: EASE }}
      style={{ transformPerspective: 1200 }}
    >
      <Tilt max={7} glare={false} className="h-full rounded-[20px] sm:rounded-[28px]">
        <Tile
          {...link}
          className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-surface p-3 transition-colors duration-500 hover:border-[color:var(--hue)] sm:rounded-[28px] sm:p-5 md:p-6"
          style={{ ['--hue' as string]: d.hue }}
        >
          {/* brand colour rising from below on hover */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-1/2 h-full translate-y-1/3 rounded-[50%] opacity-0 blur-3xl transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-30" style={{ background: d.hue }} />
          <span aria-hidden="true" className="absolute inset-x-6 top-0 h-[3px] origin-left scale-x-0 rounded-b-full transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" style={{ background: d.hue }} />

          <div className="relative flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-faint uppercase">
            <span>{String(i + 1).padStart(2, '0')}</span>
            {d.website ? (
              <span className="grid h-8 w-8 place-items-center rounded-full border border-line text-fg transition-all sm:h-10 sm:w-10 duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[color:var(--hue)] group-hover:text-white">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            ) : (
              <span className="h-8 sm:h-10" />
            )}
          </div>

          <div className="relative mt-3 grid aspect-[16/10] grid-rows-[minmax(0,1fr)] place-items-center overflow-hidden rounded-[14px] bg-white p-3 sm:mt-5 sm:rounded-[20px] sm:p-6 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)]">
            {/* light passing over the logo */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-black/[0.06] to-transparent transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-[520%]" />
            <img
              src={d.logo}
              alt={`${d.name} logo`}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="relative max-h-full max-w-[86%] object-contain transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.07]"
            />
          </div>

          <h3 className="relative mt-3 text-[1.2rem] leading-tight font-semibold tracking-[-0.015em] sm:mt-6 sm:text-[1.9rem] lg:text-[1.45rem] xl:text-[1.7rem]">{d.name}</h3>
          <p className="relative mt-1.5 text-[13px] leading-snug text-muted sm:mt-2 sm:text-base sm:leading-normal">{d.oneLine}</p>
          {d.website && <p className="relative mt-auto truncate pt-3 font-mono text-[10px] tracking-[0.06em] text-accent-text sm:pt-6 sm:text-xs sm:tracking-[0.1em]">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{d.website.label}</span>
          </p>}
        </Tile>
      </Tilt>
    </motion.div>
  );
}

export default function Ventures() {
  return (
    <section id="ventures" aria-labelledby="ventures-title" className="gutter relative py-24 md:py-32">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <SectionLabel index="03">The Group</SectionLabel>
          <SplitWords as="h2" text="Eight companies. _One promise._" className="mt-8 text-[clamp(2.7rem,6.8vw,6.4rem)] leading-[0.95] font-semibold tracking-[-0.025em]" />
          <span id="ventures-title" className="sr-only">
            The i5 Group of Companies
          </span>
        </div>
        <p className="max-w-[34ch] text-muted">Tap a logo to visit the company’s website.</p>
      </div>

      {/* the i5 hand at the root, branching to its eight companies */}
      <div className="mt-14 flex flex-col items-center" aria-hidden="true">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE }} className="flex items-center gap-3">
          <I5Mark className="h-14 w-auto" />
          <span className="text-left leading-none">
            <span className="block text-3xl font-semibold tracking-[-0.025em]">i5</span>
            <span className="mt-1 block font-mono text-[10px] tracking-[0.22em] text-muted uppercase">Group of Companies</span>
          </span>
        </motion.div>
        <svg viewBox="0 0 1200 110" preserveAspectRatio="none" className="mt-4 hidden h-[90px] w-full lg:block">
          {['M600 0 C600 70 145 40 145 110', 'M600 0 C600 70 448 40 448 110', 'M600 0 C600 70 752 40 752 110', 'M600 0 C600 70 1055 40 1055 110'].map((path, i) => (
            <motion.path
              key={path}
              d={path}
              fill="none"
              stroke={ventures[i].hue}
              strokeWidth="2"
              strokeDasharray="1 0"
              vectorEffect="non-scaling-stroke"
              initial={DRAW_FROM}
              whileInView={DRAW_TO}
              viewport={{ once: true }}
              transition={{ duration: 1.3, delay: 0.3 + i * 0.12, ease: EASE }}
            />
          ))}
        </svg>
        <div className="mt-4 h-10 w-px bg-line lg:hidden" />
      </div>

      <div className="mt-2 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {ventures.map((d, i) => (
          <VentureTile key={d.id} d={d} i={i} />
        ))}
      </div>
    </section>
  );
}
