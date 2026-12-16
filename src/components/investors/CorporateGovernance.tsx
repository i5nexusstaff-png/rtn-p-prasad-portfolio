import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock3, FileDown, Plus } from 'lucide-react';
import { disclosures, faqs, governance } from '../../data/investors';
import { EASE, Reveal } from '../ui/motion';
import { IrHeading } from './shared';

/** Approved documents only. Categories without documents are not rendered (nothing empty or misleading). */
function DisclosureLibrary() {
  const live = disclosures.filter((d) => d.docs.length > 0);
  if (!live.length) return null;
  return (
    <div className="mt-16">
      <h3 className="text-2xl font-semibold">Disclosures</h3>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {live.map((cat) => (
          <div key={cat.id} className="ir-spot ir-corners rounded-3xl border border-line bg-[var(--ir-panel)] p-6">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-accent-text uppercase">{cat.title}</p>
            <ul className="mt-4 divide-y divide-line">
              {cat.docs.map((d) => (
                <li key={d.href}>
                  <a href={d.href} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 py-3 text-[14px] md:text-[15px] hover:text-accent-text">
                    <span>
                      {d.title}
                      <span className="block text-[12px] text-faint">
                        {d.date}
                        {d.size ? ` · ${d.size}` : ''}
                      </span>
                    </span>
                    <FileDown size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mt-20 grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.24em] text-muted uppercase">Questions</p>
        <h3 className="mt-3 text-[clamp(1.9rem,3vw,2.6rem)] leading-tight font-semibold">Frequently asked</h3>
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <li key={f.q}>
              <h4 className="font-sans text-base tracking-normal">
                <button
                  type="button"
                  id={`ir-faq-q${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`ir-faq-a${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-center justify-between gap-6 py-5 text-left text-[15px] md:text-[17px] font-semibold transition-colors hover:text-accent-text"
                >
                  {f.q}
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ${isOpen ? 'rotate-45 border-[#8c6452] bg-[#8c6452] text-white' : 'border-line'}`}>
                    <Plus size={16} aria-hidden="true" />
                  </span>
                </button>
              </h4>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`ir-faq-a${i}`}
                    role="region"
                    aria-labelledby={`ir-faq-q${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[70ch] pr-14 pb-6 text-[14px] md:text-[15px] leading-relaxed text-muted">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function CorporateGovernance() {
  return (
    <section id="ir-governance" aria-labelledby="ir-governance-title" className="gutter relative py-24 md:py-32">
      <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
        <IrHeading index="09" label="Corporate Governance & Transparency" text="Trust Begins with _Transparency._" id="ir-governance-title" />
        <Reveal delay={0.1}>
          <p className="max-w-[50ch] text-[15px] md:text-[17px] leading-relaxed text-muted">
            What is published today, and what will be added when it is officially approved. Items marked “To be published” are not yet available.
          </p>
        </Reveal>
      </div>

      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {governance.map((g, i) => (
          <motion.li
            key={g.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: EASE }}
            className={`flex flex-col rounded-3xl border p-6 md:p-7 ${g.status === 'published' ? 'border-line bg-[var(--ir-panel)]' : 'border-dashed border-line bg-transparent'} ${i === governance.length - 1 ? 'lg:col-span-1 md:col-span-2' : ''}`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-sm font-semibold text-faint">0{i + 1}</span>
              {g.status === 'published' ? (
                <span className="rounded-full bg-[#7bb662]/15 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#4f8f36] uppercase">Available</span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                  <Clock3 size={12} aria-hidden="true" /> To be published
                </span>
              )}
            </div>
            <h3 className="mt-5 text-[1.45rem] leading-tight font-semibold">{g.title}</h3>
            <p className="mt-2 flex-1 text-[14px] md:text-[15px] leading-relaxed text-muted">{g.text}</p>
            {g.link && (
              <a href={g.link.href} target="_blank" rel="noreferrer" className="group mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent-text">
                {g.link.label}
                <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
              </a>
            )}
          </motion.li>
        ))}
      </ul>

      <DisclosureLibrary />
      <Faq />
    </section>
  );
}
