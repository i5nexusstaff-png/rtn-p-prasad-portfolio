import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Landmark } from 'lucide-react';
import { navItems } from '../data/portfolio';
import { irSections } from '../data/investors';
import { contact } from '../data/company';
import { useSmoothScroll, useScrollLock } from '../hooks/smoothScroll';
import { useActiveSection } from '../lib/useActiveSection';
import { navigate, type Route } from '../lib/router';
import { EASE, Magnetic } from './ui/motion';
import { I5Mark } from './ui/I5Logo';
import FounderSocials from './ui/FounderSocials';

const IR_ITEMS = irSections.filter((s) => s.nav).map((s) => ({ id: s.id, label: s.nav }));
const HOME_IDS = navItems.map((n) => n.id);
const IR_IDS = IR_ITEMS.map((n) => n.id);

export default function Nav({ ready, route = 'home' }: { ready: boolean; route?: Route }) {
  const investors = route === 'investors';
  const items: readonly { id: string; label: string }[] = investors ? IR_ITEMS : navItems;
  const active = useActiveSection(investors ? IR_IDS : HOME_IDS, investors ? 'ir-top' : 'home');
  const { scrollTo } = useSmoothScroll();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setCompact(y > 40);
    setHidden(y > 600 && y > prev && !open);
  });

  useScrollLock(open);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollTo(id === 'home' || id === 'ir-top' ? 0 : `#${id}`), open ? 350 : 0);
  };
  const goRoute = (to: Route, hash = '') => {
    setOpen(false);
    window.setTimeout(() => navigate(to, hash), open ? 350 : 0);
  };

  return (
    <>
      <motion.div aria-hidden="true" className="hand-stripe fixed inset-x-0 top-0 z-[85] h-[2px] origin-left" style={{ scaleX: progress }} />
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={ready ? { y: hidden ? -110 : 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: EASE, delay: ready && !compact ? 0.6 : 0 }}
        className={`fixed inset-x-0 top-0 z-[75] transition-[background-color,box-shadow,backdrop-filter] duration-500 ${compact && !open ? 'nav-frost' : ''}`}
      >
        <nav aria-label="Primary" className={`gutter flex items-center justify-between gap-4 transition-[padding] duration-500 ${compact ? 'py-3' : 'py-5 md:py-6'}`}>
          <a
            href={investors ? '/investors/' : '#home'}
            onClick={(e) => {
              e.preventDefault();
              go(investors ? 'ir-top' : 'home');
            }}
            className={`group flex shrink-0 items-center gap-3 ${investors ? 'glass rounded-full py-1.5 pr-5 pl-2.5' : ''}`}
            aria-label={investors ? 'i5 Groups Investor Relations, back to top' : 'Rtn. P. Prasad, back to top'}
          >
            <I5Mark key={String(ready)} animate={ready} delay={0.5} className="h-10 w-auto transition-transform duration-500 group-hover:-rotate-6" />
            <span className="h-8 w-px bg-line" aria-hidden="true" />
            {investors ? (
              <span className="leading-none">
                <span className="block font-display text-[19px] font-semibold">i5 Groups</span>
                <span className="mt-1 block text-[10px] font-semibold tracking-[0.22em] text-muted uppercase">Investor Relations</span>
              </span>
            ) : (
              <span className="leading-none">
                <span className="block font-serif text-[14px] md:text-[15px] italic text-muted">Rtn. P.</span>
                <span className="block font-display text-[21px] font-semibold">Prasad</span>
              </span>
            )}
          </a>

          <ul className="glass hidden items-center gap-1 rounded-full p-1.5 lg:flex">
            {items.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(n.id);
                  }}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`relative block rounded-full py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-300 ${investors ? 'px-3 xl:px-4' : 'px-4'} ${active === n.id ? 'text-on-accent' : 'text-muted hover:text-fg'}`}
                >
                  {active === n.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 pr-[92px] md:pr-[112px]">
            {investors ? (
              <>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    goRoute('home');
                  }}
                  className="group hidden items-center gap-2 rounded-full border border-line bg-bg/60 px-4 py-2.5 text-[13px] font-medium backdrop-blur-md transition-colors hover:border-accent 2xl:inline-flex"
                >
                  <ArrowLeft size={14} className="transition-transform duration-500 group-hover:-translate-x-0.5" aria-hidden="true" />
                  Chairman’s portfolio
                </a>
                {/* Between lg and xl the section links fill the row; the hero carries the same CTA. */}
                <div className="hidden md:block lg:hidden xl:block">
                  <Magnetic>
                    <a
                      href="#ir-enquiry"
                      onClick={(e) => {
                        e.preventDefault();
                        go('ir-enquiry');
                      }}
                      className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[13px] font-semibold text-on-accent shadow-[0_14px_34px_-14px_rgba(140,100,82,0.9)] transition-colors hover:bg-[#6e5248]"
                    >
                      Enquire
                      <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                    </a>
                  </Magnetic>
                </div>
              </>
            ) : (
              <>
                <div className="hidden xl:block">
                  <Magnetic>
                    <a
                      href={contact.phones[0].href}
                      className="group inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-5 py-2.5 text-[13px] font-medium backdrop-blur-md transition-colors hover:border-accent"
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
                      </span>
                      Let’s talk
                      <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" />
                    </a>
                  </Magnetic>
                </div>
                <div className="hidden md:block">
                  <Magnetic>
                    <a
                      href="/investors/"
                      onClick={(e) => {
                        e.preventDefault();
                        goRoute('investors');
                      }}
                      className="sheen group inline-flex items-center gap-2 rounded-full bg-[#8c6452] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_14px_34px_-14px_rgba(140,100,82,0.9)] transition-colors hover:bg-[#51413b]"
                    >
                      <Landmark size={14} aria-hidden="true" />
                      Investors
                      <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                    </a>
                  </Magnetic>
                </div>
              </>
            )}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="glass relative flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
            >
              <span className={`absolute h-px w-4 bg-fg transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-[3px]'}`} />
              <span className={`absolute h-px w-4 bg-fg transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-[3px]'}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[74] flex flex-col justify-between overflow-y-auto bg-bg px-6 pt-28 pb-10 lg:hidden"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-2">
              {items.map((n, i) => (
                <li key={n.id} className="overflow-hidden">
                  <motion.a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(n.id);
                    }}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.8, delay: 0.25 + i * 0.05, ease: EASE }}
                    className={`flex items-baseline gap-4 font-display leading-[1.05] font-semibold ${investors ? 'text-[11vw] sm:text-6xl' : 'text-[14vw] sm:text-7xl'}`}
                  >
                    <span className="font-mono text-xs tracking-[0.2em] text-accent-text">0{i + 1}</span>
                    {n.label}
                  </motion.a>
                </li>
              ))}
              <li className="overflow-hidden pt-4">
                <motion.a
                  href={investors ? '/' : '/investors/'}
                  onClick={(e) => {
                    e.preventDefault();
                    goRoute(investors ? 'home' : 'investors');
                  }}
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, delay: 0.25 + items.length * 0.05, ease: EASE }}
                  className="inline-flex items-center gap-3 rounded-full bg-[#8c6452] px-6 py-3.5 text-base font-semibold text-white"
                >
                  {investors ? <ArrowLeft size={16} aria-hidden="true" /> : <Landmark size={16} aria-hidden="true" />}
                  {investors ? 'Chairman’s portfolio' : 'Investor Relations'}
                  {!investors && <ArrowUpRight size={16} aria-hidden="true" />}
                </motion.a>
              </li>
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-10 flex flex-wrap gap-3 text-sm text-muted">
              {!investors && <FounderSocials delay={0.6} className="mb-2 w-full" />}
              {contact.phones.map((p) => (
                <a key={p.href} href={p.href} className="rounded-full border border-line px-4 py-2">
                  {p.label}
                </a>
              ))}
              <a href={`mailto:${contact.email}`} className="rounded-full border border-line px-4 py-2">
                {contact.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
