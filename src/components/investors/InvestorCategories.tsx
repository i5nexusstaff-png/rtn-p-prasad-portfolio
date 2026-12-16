import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { investorCards } from '../../data/investors';
import { EASE, Reveal, Tilt } from '../ui/motion';
import { SCENES } from './InvestorScenes';
import { ICONS, IrHeading, useEnquiry } from './shared';

/** The animated scene at the top of a card; it plays only while on screen, and holds still for reduced motion. */
function CardScene({ category }: { category: keyof typeof SCENES }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion() ?? false;
  const Scene = SCENES[category];
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(120% 70% at 50% 0%, #fbefe8 0%, #fdf9f4 55%, #ffffff 100%)' }} />
      <div aria-hidden="true" className="blueprint absolute inset-0 [--grid:rgba(81,65,59,0.045)] [mask-image:linear-gradient(180deg,#000_40%,transparent_75%)]" />
      <div ref={ref} aria-hidden="true" className="relative min-h-[190px] md:min-h-[230px] flex-1 transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]">
        <div className="absolute inset-0 px-4 pt-6">
          <Scene play={inView && !reduce} />
        </div>
      </div>
    </>
  );
}

export default function InvestorCategories() {
  const { startEnquiry } = useEnquiry();
  return (
    <section id="ir-categories" aria-labelledby="ir-categories-title" className="gutter relative py-24 md:py-32">
      <IrHeading index="03" label="Who We Work With" text="Find Your Place in _Our Growth._" id="ir-categories-title" align="center" className="mx-auto" />
      <Reveal delay={0.1}>
        <p className="mx-auto mt-6 max-w-[56ch] text-center text-[15px] md:text-[17px] leading-relaxed text-muted">
          Choose the path that describes you. Each one opens the enquiry form with your category already selected.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {investorCards.map((c, i) => {
          const Icon = ICONS[c.icon];
          return (
            <motion.div
              key={c.category}
              initial={{ opacity: 0, y: 70, rotateX: 18 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1.1, delay: 0.1 + i * 0.12, ease: EASE }}
              style={{ transformPerspective: 1200 }}
              className={i === 2 ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <Tilt max={5} className="h-full rounded-[26px]">
                <article className="ir-spot group relative flex h-full min-h-[420px] md:min-h-[560px] flex-col justify-end overflow-hidden rounded-[26px] border border-line bg-white text-fg shadow-[0_30px_70px_-50px_rgba(81,65,59,0.45)] transition-[border-color,box-shadow] duration-700 hover:border-[#c9a08c]/70 hover:shadow-[0_50px_90px_-50px_rgba(81,65,59,0.55)]">
                  <CardScene category={c.category} />
                  <span aria-hidden="true" className="ir-goldline absolute inset-x-8 top-0 h-px origin-center scale-x-0 transition-transform duration-700 group-hover:scale-x-100" />
                  <div className="relative p-7 pt-2">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#8c6452] text-white shadow-[0_14px_30px_-10px_rgba(140,100,82,0.9)] transition-transform duration-700 group-hover:rotate-[-8deg] group-hover:scale-105">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-[1.8rem] leading-tight md:mt-6 md:text-[2rem] font-semibold">{c.title}</h3>
                    <p className="mt-3 text-[14px] md:text-[15px] leading-relaxed text-muted">{c.text}</p>
                    <button
                      type="button"
                      onClick={() => startEnquiry({ category: c.category })}
                      className="mt-7 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#8c6452]/25 bg-[#8c6452]/[0.06] px-6 py-3 text-[14px] font-semibold text-[#8c6452] transition-[background-color,color,border-color] duration-300 group-hover:border-[#8c6452] group-hover:bg-[#8c6452] group-hover:text-white"
                    >
                      {c.cta}
                      <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Tilt>
            </motion.div>
          );
        })}
      </div>
      <Reveal>
        <p className="mt-8 text-center text-[14px] md:text-[15px] text-muted">
          Representing an institution?{' '}
          <button type="button" onClick={() => startEnquiry({ category: 'institutional', interests: ['corporate'] })} className="font-semibold text-accent-text underline decoration-1 underline-offset-4 hover:decoration-2">
            Send an institutional enquiry
          </button>
          .
        </p>
      </Reveal>
    </section>
  );
}
