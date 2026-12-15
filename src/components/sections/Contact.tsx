import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { contact, site, waLink } from '../../data/company';
import { ventures } from '../../data/ventures';
import { useSmoothScroll } from '../../hooks/smoothScroll';
import { EASE, Magnetic, Reveal, SectionLabel } from '../ui/motion';
import { I5Mark } from '../ui/I5Logo';
import FounderSocials from '../ui/FounderSocials';

const HEAD = ['Let’s', 'build', 'your'];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const headRef = useRef<HTMLHeadingElement>(null);
  const headIn = useInView(headRef, { once: true, margin: '0px 0px -10% 0px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const circle = useTransform(scrollYProgress, [0.3, 1], [reduce ? 1 : 0.4, 1]);
  const spin = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -90, 0]);

  const cards = [
    { icon: Phone, label: 'Call', lines: contact.phones.map((p) => ({ text: p.label, href: p.href })) },
    { icon: MessageCircle, label: 'WhatsApp', lines: [{ text: contact.whatsapp.label, href: waLink('Hello, I would like to know more about i5 projects.') }] },
    { icon: Mail, label: 'Email', lines: [{ text: contact.email, href: `mailto:${contact.email}` }] },
  ];

  return (
    <footer id="contact" ref={ref} aria-labelledby="contact-title" className="espresso relative overflow-hidden pt-28 md:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[30%] left-1/2 h-[90vh] w-[120vw] -translate-x-1/2 rounded-[50%]" style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }} />
      <div className="gutter relative">
        <SectionLabel index="09">Contact</SectionLabel>

        <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
          <h2 ref={headRef} id="contact-title" className="text-[clamp(3.6rem,10.5vw,10.5rem)] leading-[0.88] font-semibold tracking-[-0.03em]" aria-label="Let’s build your dream.">
            {HEAD.map((w, i) => (
              <span key={w} aria-hidden="true" className="-mt-[0.1em] mr-[0.22em] -mb-[0.16em] inline-block overflow-hidden pt-[0.1em] pb-[0.22em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={headIn ? { y: '0%' } : {}}
                  transition={{ duration: 1.1, delay: i * 0.08, ease: EASE }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
            <span aria-hidden="true" className="-mt-[0.1em] -mb-[0.12em] inline-block overflow-hidden pt-[0.1em] pb-[0.22em] align-bottom">
              <motion.span
                className="gilded inline-block pr-[0.08em] font-serif font-medium italic"
                initial={{ y: '110%' }}
                animate={headIn ? { y: '0%' } : {}}
                transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
              >
                dream.
              </motion.span>
            </span>
          </h2>

          <motion.div style={{ scale: circle, rotate: spin }} className="justify-self-start lg:justify-self-end">
            <Magnetic strength={0.4}>
              <a
                href={contact.phones[0].href}
                data-cursor="link"
                className="sheen group relative grid h-44 w-44 place-items-center rounded-full bg-accent text-center text-on-accent shadow-[0_30px_80px_-20px_rgba(182,139,120,0.75)] md:h-56 md:w-56"
              >
                <span className="absolute inset-0 rounded-full bg-fg transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] [transform:scale(0)] group-hover:[transform:scale(1)]" />
                <span className="relative transition-colors duration-500 group-hover:text-bg">
                  <Phone size={22} className="mx-auto mb-2" aria-hidden="true" />
                  <span className="block text-lg font-semibold">Book a site visit</span>
                  <span className="block font-mono text-xs tracking-[0.14em] opacity-80">{contact.phones[0].label}</span>
                </span>
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-3 sm:gap-4 md:mt-20 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08} className="group flex items-center gap-4 rounded-3xl border border-line bg-bg p-4 transition-colors duration-500 hover:border-accent/60 sm:p-5 md:block md:p-7">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-surface text-accent transition-transform duration-500 group-hover:-rotate-12">
                <c.icon size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono md:mt-6 text-[11px] tracking-[0.2em] text-muted uppercase">{c.label}</p>
              {c.lines.map((l) => (
                <a key={l.href} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="mt-0.5 block text-lg font-medium tracking-[-0.02em] break-all transition-colors hover:text-accent-text md:mt-1 md:text-xl">
                  {l.text}
                </a>
              ))}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-3 grid gap-3 sm:mt-4 sm:gap-4 md:grid-cols-2">
          {contact.offices.map((o, i) => (
            <Reveal key={o.name} delay={i * 0.08} className="flex flex-col justify-between gap-4 rounded-3xl border border-line bg-bg p-5 sm:flex-row sm:items-end sm:gap-6 md:p-7">
              <div>
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                  <MapPin size={13} className="text-accent" aria-hidden="true" /> {o.name}
                </p>
                <address className="mt-3 leading-relaxed not-italic">
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
              <a href={o.directions} target="_blank" rel="noreferrer" className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent">
                Directions <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col gap-5 rounded-3xl border border-line bg-surface-2/60 p-5 sm:mt-16 sm:gap-6 md:p-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Follow Rtn. P. Prasad</p>
            <p className="mt-2 font-display text-2xl font-semibold">Stories, site visits and milestones, first-hand.</p>
          </div>
          <FounderSocials size={18} labels />
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">The i5 Group of Companies</p>
          <div className="flex flex-wrap items-center gap-3">
            {ventures.map((d) =>
              d.website ? (
                <a key={d.id} href={d.website.href} target="_blank" rel="noreferrer" aria-label={`${d.name} website`} className="grid h-14 w-20 grid-rows-[minmax(0,1fr)] place-items-center rounded-xl bg-white p-1.5 transition-transform duration-500 hover:-translate-y-1">
                  <img src={d.logo} alt="" referrerPolicy="no-referrer" loading="lazy" className="max-h-full max-w-full object-contain" />
                </a>
              ) : (
                <span key={d.id} className="grid h-14 w-20 grid-rows-[minmax(0,1fr)] place-items-center rounded-xl bg-white p-1.5">
                  <img src={d.logo} alt={d.name} loading="lazy" className="max-h-full max-w-full object-contain" />
                </span>
              ),
            )}
          </div>
        </div>
      </div>

      {/* sign-off */}
      <div className="relative mt-16 overflow-hidden" aria-hidden="true">
        <p className="text-outline text-center text-[17vw] leading-[0.8] font-semibold tracking-[-0.03em] whitespace-nowrap transition-colors duration-700 hover:text-accent/80">Think high.</p>
      </div>

      <div className="gutter relative flex flex-col items-start justify-between gap-4 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center">
        <p className="flex items-center gap-3">
          <I5Mark className="h-7 w-auto" />© {new Date().getFullYear()} {site.name} · {site.officialGroupName}
        </p>
        <p className="font-serif text-base italic">{site.tagline}</p>
        <button type="button" onClick={() => scrollTo(0)} className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 transition-colors hover:border-accent hover:text-fg">
          Back to top <ArrowUp size={14} className="transition-transform duration-500 group-hover:-translate-y-1" />
        </button>
      </div>
    </footer>
  );
}
