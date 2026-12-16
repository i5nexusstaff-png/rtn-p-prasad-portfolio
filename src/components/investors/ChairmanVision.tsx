import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Quote } from 'lucide-react';
import { chairman } from '../../data/investors';
import { navigate } from '../../lib/router';
import { EASE, Magnetic, Reveal, SectionLabel, SplitWords } from '../ui/motion';
import { GoldRule } from './shared';

export default function ChairmanVision() {
  const [tab, setTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 60, reduce ? 0 : -60]);
  const current = chairman.tabs[tab];

  const onKey = (e: KeyboardEvent) => {
    const n = chairman.tabs.length;
    const next = e.key === 'ArrowRight' ? (tab + 1) % n : e.key === 'ArrowLeft' ? (tab - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="ir-chairman" ref={ref} aria-labelledby="ir-chairman-title" className="relative overflow-hidden bg-surface py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(60% 70% at 20% 60%, rgba(201,160,140,0.22), transparent 70%)' }} />
      <div className="gutter relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* portrait */}
        <div className="relative mx-auto w-full max-w-[270px] md:max-w-[460px]">
          <div aria-hidden="true" className="absolute inset-x-6 top-[12%] bottom-0 rounded-t-[220px] border border-[#c9a08c]/40 bg-[linear-gradient(180deg,#8c6452,#51413b)] shadow-[0_50px_90px_-50px_rgba(81,65,59,0.7)]" />
          <div aria-hidden="true" className="absolute inset-x-12 top-[18%] bottom-0 rounded-t-[200px] border border-[#ecdcd3]/50" />
          <motion.img
            style={{ y: photoY }}
            src={chairman.photo.src}
            alt={chairman.photo.alt}
            width={chairman.photo.width}
            height={chairman.photo.height}
            loading="lazy"
            decoding="async"
            className="portrait relative z-10 mx-auto h-auto w-[88%]"
          />
          <div className="absolute inset-x-0 bottom-0 z-20 h-52 bg-gradient-to-t from-surface from-65% to-transparent md:h-24 md:from-0%" aria-hidden="true" />
          <div className="relative z-30 -mt-6 text-center md:-mt-10">
            <p className="font-display text-3xl font-semibold">{chairman.name}</p>
            <p className="mt-1 text-[13px] font-semibold tracking-[0.12em] text-[#9c7260] uppercase">{chairman.title}</p>
            <p className="mt-0.5 text-[13px] text-muted">{chairman.subtitle}</p>
          </div>
        </div>

        <div className="min-w-0">
          <SectionLabel index="06">Chairman’s Vision</SectionLabel>
          <SplitWords as="h2" text={chairman.heading} className="mt-7 text-[clamp(2.3rem,5vw,4.4rem)] leading-[1.04] font-semibold" stagger={0.045} />
          <GoldRule className="mt-6" />
          <span id="ir-chairman-title" className="sr-only">
            {chairman.heading.replace(/_/g, '')}
          </span>

          <Reveal delay={0.1}>
            <figure className="relative mt-8 border-l-2 border-[#c9a08c] pl-6">
              <Quote size={28} className="absolute -top-1 -left-[15px] bg-surface p-1 text-[#b68b78]" aria-hidden="true" />
              <blockquote className="font-display text-[clamp(1.2rem,1.8vw,1.5rem)] leading-snug italic">{chairman.quote}</blockquote>
            </figure>
          </Reveal>

          {/* tabs: philosophy, journey, milestones, vision, expansion */}
          <Reveal delay={0.15}>
            <div className="mt-10">
              <div role="tablist" aria-label="About the Chairman" className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto border-b border-line px-1" onKeyDown={onKey}>
                {chairman.tabs.map((t, i) => (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    type="button"
                    id={`${base}-tab-${t.id}`}
                    aria-selected={tab === i}
                    aria-controls={`${base}-panel`}
                    tabIndex={tab === i ? 0 : -1}
                    onClick={() => setTab(i)}
                    className={`relative shrink-0 px-4 py-3 text-[14px] font-semibold transition-colors ${tab === i ? 'text-fg' : 'text-muted hover:text-fg'}`}
                  >
                    {t.label}
                    {tab === i && <motion.span layoutId="ir-tab-line" className="absolute inset-x-2 -bottom-px h-[2px] bg-[#8c6452]" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  </button>
                ))}
              </div>
              <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${current.id}`} tabIndex={0} className="min-h-[220px] pt-6">
                <AnimatePresence mode="wait">
                  <motion.div key={current.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: EASE }}>
                    <h3 className="text-2xl font-semibold">{current.title}</h3>
                    {current.body.map((p) => (
                      <p key={p} className="mt-3 max-w-[62ch] text-[14px] md:text-[15px] leading-relaxed text-muted">
                        {p}
                      </p>
                    ))}
                    {current.list.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {current.list.map((l) => (
                          <li key={l} className="flex gap-3 text-[14px] md:text-[15px] leading-relaxed">
                            <span aria-hidden="true" className="mt-[0.6em] h-[6px] w-[6px] shrink-0 rotate-45 bg-[#c9a08c]" />
                            {l}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Magnetic strength={0.25}>
              <a
                href="/#about"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('home', '#about');
                }}
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#8c6452] px-7 py-3.5 text-[14px] md:text-[15px] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(140,100,82,0.9)] transition-colors hover:bg-[#6e5248]"
              >
                {chairman.cta}
                <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
              </a>
            </Magnetic>
            <a href={chairman.source} target="_blank" rel="noreferrer" className="text-[13px] text-muted underline underline-offset-4 hover:text-fg">
              Official MD profile ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
