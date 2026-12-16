import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { nri } from '../../data/investors';
import { EASE, Reveal } from '../ui/motion';
import { ICONS, IrHeading, btnPrimary, useEnquiry } from './shared';

const fmt = (tz: string, d: Date) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz }).format(d);

/** Live local times, so an NRI can see when Chennai office hours fall for them. */
function useNow(stepMs = 30_000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), stepMs);
    return () => window.clearInterval(t);
  }, [stepMs]);
  return now;
}

export default function NRICorner() {
  const { startEnquiry } = useEnquiry();
  const now = useNow();
  const [open, setOpen] = useState(false);

  return (
    <section id="ir-nri" aria-labelledby="ir-nri-title" className="relative overflow-hidden bg-surface py-24 md:py-32">
      <div className="gutter relative">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <IrHeading index="04" label="NRI Investment Corner" text={nri.heading} id="ir-nri-title" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[52ch] text-[15px] md:text-[17px] leading-relaxed text-muted">{nri.intro}</p>
            </Reveal>

            {/* world clocks */}
            <Reveal delay={0.15}>
              <div className="mt-10 rounded-3xl border border-line bg-[var(--ir-panel)] p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">Serving NRIs in</p>
                  <p className="text-[13px] text-muted">
                    Chennai now <span className="ml-1 font-display text-lg font-semibold text-fg tabular-nums">{fmt('Asia/Kolkata', now)}</span> IST
                  </p>
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {nri.markets.map((m, i) => (
                    <motion.li
                      key={m.country}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
                      className="rounded-2xl bg-surface px-4 py-3 transition-colors duration-300 hover:bg-surface-2"
                    >
                      <p className="text-[14px] md:text-[15px] font-semibold">{m.country}</p>
                      <p className="mt-0.5 flex items-baseline justify-between gap-2 text-[13px] text-muted">
                        {m.city}
                        <span className="font-display text-base font-semibold text-accent-text tabular-nums">{fmt(m.tz, now)}</span>
                      </p>
                    </motion.li>
                  ))}
                </ul>
                <p className="mt-4 text-[13px] text-muted">…and NRIs in every other country. Consultations are arranged to suit your time zone.</p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button type="button" onClick={() => startEnquiry({ category: 'nri' })} className={btnPrimary}>
                  {nri.cta}
                  <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <a href={nri.guidelines.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-[14px] md:text-[15px] font-semibold text-accent-text underline decoration-1 underline-offset-4">
                  {nri.guidelines.label}
                  <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {nri.features.map((f, i) => {
                const Icon = ICONS[f.icon];
                return (
                  <motion.li
                    key={f.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                    transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }}
                    className={`ir-spot ir-corners group rounded-3xl border border-line bg-[var(--ir-panel)] p-5 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[color-mix(in_oklab,var(--accent)_45%,var(--line))] ${i === nri.features.length - 1 ? 'sm:col-span-2' : ''}`}
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface text-accent-text transition-colors duration-500 group-hover:bg-[#8c6452] group-hover:text-white">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-sans text-[14.5px] md:text-[16px] font-bold tracking-normal">{f.title}</h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-muted">{f.text}</p>
                  </motion.li>
                );
              })}
            </ul>

            {/* FEMA / RBI disclaimer: always visible summary, full text on demand */}
            <Reveal delay={0.1}>
              <aside aria-labelledby="ir-fema-title" className="mt-4 rounded-3xl border border-[#c9a08c]/60 bg-[color-mix(in_oklab,#c9a08c_10%,var(--ir-panel))] p-5 md:p-6">
                <h3 id="ir-fema-title" className="flex items-center gap-2 font-sans text-[13px] font-bold tracking-[0.16em] uppercase">
                  <Info size={16} className="text-[#9c7260]" aria-hidden="true" /> Important: FEMA and RBI regulations
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed">{nri.disclaimer[0]}</p>
                <p className="mt-2 text-[14px] leading-relaxed">{nri.disclaimer[1]}</p>
                <div id="ir-fema-more" hidden={!open}>
                  {nri.disclaimer.slice(2).map((p) => (
                    <p key={p} className="mt-2 text-[14px] leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
                <button type="button" aria-expanded={open} aria-controls="ir-fema-more" onClick={() => setOpen((o) => !o)} className="mt-3 text-[14px] font-semibold text-accent-text underline underline-offset-4">
                  {open ? 'Show less' : 'Read the full note'}
                </button>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
