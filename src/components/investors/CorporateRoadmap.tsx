import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { roadmap } from '../../data/investors';
import { EASE, Reveal } from '../ui/motion';
import { IrHeading } from './shared';

export default function CorporateRoadmap() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const line = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);
  const stops = [...roadmap.past.map((p) => ({ ...p, future: false })), ...roadmap.visions.map((v) => ({ year: v.year, title: v.label, text: v.text, future: true }))];

  return (
    <section id="ir-roadmap" aria-labelledby="ir-roadmap-title" className="gutter relative py-24 md:py-32">
      <IrHeading index="07" label="Vision 2035 & 2045" text={roadmap.heading} id="ir-roadmap-title" />

      {/* the two ambitions */}
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {roadmap.visions.map((v, i) => (
          <Reveal key={v.year} delay={i * 0.12}>
            <article className={`ir-corners group relative h-full overflow-hidden rounded-[26px] p-8 md:p-10 ${i === 0 ? 'bg-[var(--ir-panel)] border border-line' : 'ir-dark bg-[#51413b]'}`}>
              <span aria-hidden="true" className={`pointer-events-none absolute -right-4 -bottom-10 font-display text-[9rem] leading-none font-bold select-none md:text-[11rem] ${i === 0 ? 'text-[color-mix(in_oklab,var(--accent)_10%,transparent)]' : 'text-white/10'}`}>
                {v.year}
              </span>
              <p className={`text-[11px] font-semibold tracking-[0.24em] uppercase ${i === 0 ? 'text-accent-text' : 'text-[#ecdcd3]'}`}>{v.label}</p>
              <p className="relative mt-5 max-w-[22ch] font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-tight font-semibold">{v.text}</p>
              <p className={`relative mt-6 text-[13px] ${i === 0 ? 'text-muted' : 'text-[#e4d9cf]'}`}>{i === 0 ? 'Tamil Nadu' : 'India'} · long-term ambition</p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* timeline */}
      <div ref={ref} className="relative mt-16">
        <div className="absolute top-0 bottom-0 left-[11px] w-px bg-line md:top-[11px] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto" aria-hidden="true" />
        <motion.div
          aria-hidden="true"
          className="absolute top-0 left-[11px] w-px origin-top bg-[#8c6452] md:hidden"
          style={{ scaleY: line, height: '100%' }}
        />
        <motion.div aria-hidden="true" className="absolute top-[11px] left-0 hidden h-px w-full origin-left bg-[#8c6452] md:block" style={{ scaleX: line }} />
        <ol className="relative grid gap-8 md:grid-cols-5 md:gap-6">
          {stops.map((s, i) => (
            <motion.li
              key={`${s.year}-${s.title}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
              className="relative pl-10 md:pt-10 md:pl-0"
            >
              <span
                aria-hidden="true"
                className={`absolute top-0 left-0 grid h-[23px] w-[23px] place-items-center rounded-full border-2 ${s.future ? 'border-dashed border-[#8c6452] bg-bg' : 'border-[#8c6452] bg-[#8c6452]'}`}
              >
                {!s.future && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </span>
              <p className={`font-display text-3xl font-semibold ${s.future ? 'text-accent-text' : ''}`}>{s.year}</p>
              <p className="mt-1 text-[14px] md:text-[15px] font-semibold">{s.title}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-muted">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>

      <p className="mt-10 max-w-[80ch] border-t border-line pt-5 text-[13px] leading-relaxed text-faint">{roadmap.note}</p>
    </section>
  );
}
