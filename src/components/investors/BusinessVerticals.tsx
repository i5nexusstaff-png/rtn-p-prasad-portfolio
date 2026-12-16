import { motion } from 'framer-motion';
import { ArrowUpRight, MousePointerClick } from 'lucide-react';
import { divisionById, type DivisionId } from '../../data/divisions';
import { groupName, verticals, type Vertical } from '../../data/investors';
import { EASE, Reveal } from '../ui/motion';
import { IrHeading } from './shared';

/** One company as its logo alone, set on an ivory plaque; the whole plaque opens the company's website, when it has one. */
function LogoPlaque({ v, i }: { v: Vertical; i: number }) {
  const hue = v.hue ?? divisionById(v.id as DivisionId).hue;
  const Plaque = v.href ? 'a' : 'div';
  const link = v.href
    ? {
        href: v.href,
        target: '_blank',
        rel: 'noreferrer',
        'data-cursor': 'link',
        'aria-label': `${v.name}: visit ${v.hrefLabel} (opens in a new tab)`,
        title: `Visit ${v.name}`,
      }
    : {};
  return (
    <motion.li
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.1, delay: 0.15 + i * 0.14, ease: EASE }}
      className="list-none"
    >
      <Plaque
        {...link}
        className="group relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[16px] sm:rounded-[22px] bg-white shadow-[0_24px_50px_-30px_rgba(81,65,59,0.35),inset_0_0_0_1px_rgba(201,160,140,0.3)] transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-2 hover:shadow-[0_45px_80px_-35px_rgba(81,65,59,0.5),0_0_0_1px_rgba(201,160,140,0.75)] focus-visible:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8c6452]"
        style={{ ['--hue' as string]: hue }}
      >
        {/* inner gold frame, drawn tighter on hover */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-[12px] border border-[#c9a08c]/25 sm:inset-3 sm:rounded-[16px] transition-[inset,border-color] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:inset-2 group-hover:border-[#c9a08c]/60" />
        {/* soft brand-coloured light behind the logo */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" style={{ background: `radial-gradient(60% 55% at 50% 45%, color-mix(in oklab, ${hue} 14%, transparent), transparent 70%)` }} />
        {/* light passing over the plaque */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-[1.3s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-[520%]" />

        <img
          src={v.logo}
          alt={`${v.name} logo`}
          referrerPolicy="no-referrer"
          loading="lazy"
          className={`relative max-h-[64%] max-w-[78%] object-contain mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${v.href ? 'group-hover:-translate-y-7 group-hover:scale-[0.94] group-focus-visible:-translate-y-7 group-focus-visible:scale-[0.94]' : 'group-hover:scale-[1.04]'}`}
        />

        {/* "visit" bar that rises on hover / focus */}
        {v.href && <span
          aria-hidden="true"
          className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between border-t border-[#c9a08c]/40 pt-2 text-[10px] sm:inset-x-5 sm:bottom-5 sm:pt-3 sm:text-[11px] font-semibold tracking-[0.2em] text-[#51413b] uppercase opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        >
          <span>Visit website</span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#8c6452] text-white transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight size={14} />
          </span>
        </span>}
        {/* brand colour underline */}
        <span aria-hidden="true" className="absolute inset-x-10 bottom-0 h-[3px] origin-center scale-x-0 rounded-t-full bg-[color:var(--hue)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
      </Plaque>
    </motion.li>
  );
}

export default function BusinessVerticals() {
  return (
    <section id="ir-overview" aria-labelledby="ir-overview-title" className="gutter relative py-24 md:py-32">
      <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
        <IrHeading index="01" label="Corporate Overview" text="One Vision. _Multiple Growth_ Opportunities." id="ir-overview-title" />
        <Reveal delay={0.15}>
          <p className="max-w-[52ch] text-[15px] md:text-[17px] leading-relaxed text-muted">
            {groupName} brings together land development, construction and a flagship plotted community, alongside a property channel partner, digital marketing, an event venue, a Dubai real estate company and financial solutions, so one group can take a customer from an approved plot to a finished home. Each business is
            run by its own team.
          </p>
        </Reveal>
      </div>

      {/* the logo stage: a warm ivory gallery wall framed in gold */}
      <Reveal delay={0.1}>
        <div className="relative mt-14 overflow-hidden rounded-[32px] border border-[#ecdfd7] bg-[linear-gradient(180deg,#fffdf9_0%,#f5efe5_100%)] px-5 pt-10 pb-8 shadow-[0_40px_90px_-60px_rgba(81,65,59,0.45)] sm:px-8 md:px-12 md:pt-14 md:pb-10">
          <span aria-hidden="true" className="ir-goldline absolute inset-x-10 top-0 h-px" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 80% at 50% 0%, rgba(201,160,140,0.16), transparent 70%)' }} />
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 [--grid:rgba(81,65,59,0.04)] [mask-image:radial-gradient(80%_90%_at_50%_30%,#000,transparent)]" />

          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-[#9c7260] uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-[#c9a08c]" />
              The {groupName} companies
            </p>
            <p className="flex items-center gap-2 text-[13px] text-muted">
              <MousePointerClick size={15} className="text-[#8c6452]" aria-hidden="true" />
              Select a logo to visit the company’s website
            </p>
          </div>

          <ul className="relative mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:mt-10 lg:grid-cols-4 lg:gap-6">
            {verticals.map((v, i) => (
              <LogoPlaque key={v.id} v={v} i={i} />
            ))}
          </ul>

          <div aria-hidden="true" className="relative mt-8 h-px bg-[linear-gradient(90deg,transparent,rgba(201,160,140,0.45),transparent)] md:mt-10" />
        </div>
      </Reveal>
    </section>
  );
}
