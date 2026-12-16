import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { irStats, irStatsSource, strengths } from '../../data/investors';
import { Counter, EASE, Reveal } from '../ui/motion';
import { ICONS, IrHeading } from './shared';

export default function WhyI5() {
  // the gold line beside the strengths fills as the list scrolls past
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  return (
    <section id="ir-why" aria-labelledby="ir-why-title" className="relative overflow-hidden bg-surface py-24 md:py-32">
      <div aria-hidden="true" className="ir-drift pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-70 blur-3xl" style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }} />
      <div className="gutter relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <IrHeading index="02" label="Why Consider i5 Groups" text="Built on Trust. _Driven by Vision._" id="ir-why-title" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[46ch] text-[15px] md:text-[17px] leading-relaxed text-muted">What the group has built so far, and the principles it builds on. Every figure below is as published on the group’s official website.</p>
            </Reveal>

            {/* verified figures only (company.ts → verified: true) */}
            <dl className="ir-corners mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line shadow-[0_30px_70px_-55px_rgba(81,65,59,0.5)]">
              {irStats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse bg-[var(--ir-panel)] p-5 md:p-6">
                  <dt className="mt-2 text-[13px] leading-snug text-muted">{s.label}</dt>
                  <dd className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-none font-semibold text-accent-text">
                    <Counter to={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-faint">
              Source:{' '}
              <a href={irStatsSource} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-2 hover:text-accent-text">
                i5housing.com
              </a>
            </p>
          </div>

          <ol ref={list} className="relative">
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-[27px] w-px bg-line" />
            <motion.span aria-hidden="true" style={{ scaleY: fill }} className="absolute top-2 bottom-2 left-[27px] w-px origin-top bg-gradient-to-b from-[#8c6452] via-[#c9a08c] to-[#ecdcd3]" />
            {strengths.map((s, i) => {
              const Icon = ICONS[s.icon];
              return (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                  transition={{ duration: 0.9, delay: 0.05 * i, ease: EASE }}
                  className="group relative flex gap-6 pb-9 last:pb-0"
                >
                  <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line bg-[var(--ir-panel)] text-accent-text transition-[background-color,color,transform] duration-500 group-hover:-rotate-6 group-hover:bg-[#8c6452] group-hover:text-white">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div className="pt-1">
                    <h3 className="text-[1.45rem] leading-tight font-semibold">{s.title}</h3>
                    <p className="mt-2 max-w-[54ch] text-[14px] md:text-[15px] leading-relaxed text-muted">{s.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
