import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldAlert } from 'lucide-react';
import { interestAreas, interestNote } from '../../data/investors';
import type { InterestArea } from '../../lib/investor/enquiry';
import { EASE, Reveal } from '../ui/motion';
import { ICONS, IrHeading, useEnquiry } from './shared';

/** Which form interest each tile pre-selects. */
const PRESET: InterestArea[][] = [['residential'], ['plots'], ['commercial'], ['partnership'], ['joint-venture'], ['partnership']];

export default function InvestmentAreas() {
  const { startEnquiry } = useEnquiry();
  return (
    <section id="ir-areas" aria-labelledby="ir-areas-title" className="gutter relative py-24 md:py-32">
      <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
        <IrHeading index="05" label="Areas of Interest" text="Where You Can _Explore_ With Us." id="ir-areas-title" />
        <Reveal delay={0.1}>
          <p className="max-w-[50ch] text-[15px] md:text-[17px] leading-relaxed text-muted">Tell us what interests you. Select an area to start an enquiry about it.</p>
        </Reveal>
      </div>

      <ul className="mt-12 grid gap-px overflow-hidden rounded-[26px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {interestAreas.map((a, i) => {
          const Icon = ICONS[a.icon];
          return (
            <motion.li key={a.title} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }} className="bg-bg">
              <button
                type="button"
                onClick={() => startEnquiry({ interests: PRESET[i] })}
                className="ir-spot ir-corners group relative flex h-full w-full items-start gap-5 overflow-hidden p-7 text-left transition-colors duration-500 hover:bg-[var(--ir-panel)] md:p-8"
              >
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#8c6452] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line text-accent-text transition-[transform,background-color,color] duration-500 group-hover:rotate-[-8deg] group-hover:bg-[#8c6452] group-hover:text-white">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-[1.4rem] leading-tight font-semibold">{a.title}</span>
                  <span className="mt-1.5 block text-[14px] text-muted">{a.text}</span>
                </span>
                <ArrowUpRight size={18} className="mt-1 shrink-0 text-faint transition-[transform,color] duration-500 group-hover:rotate-45 group-hover:text-accent-text" aria-hidden="true" />
              </button>
            </motion.li>
          );
        })}
      </ul>

      <Reveal>
        <p className="mt-6 flex gap-3 rounded-2xl bg-surface p-5 text-[14px] leading-relaxed text-muted">
          <ShieldAlert size={18} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-fg">Enquiry categories, not investment products. </strong>
            {interestNote}
          </span>
        </p>
      </Reveal>
    </section>
  );
}
