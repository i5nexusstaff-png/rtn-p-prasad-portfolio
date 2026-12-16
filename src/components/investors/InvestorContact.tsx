import { ArrowLeft, ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { irContact, legalFooter, groupName } from '../../data/investors';
import { site, socials, waLink } from '../../data/company';
import { useSmoothScroll } from '../../hooks/smoothScroll';
import { navigate } from '../../lib/router';
import { I5Mark } from '../ui/I5Logo';
import SignOff from '../ui/SignOff';
import { Magnetic, Reveal, SectionLabel, SplitWords } from '../ui/motion';
import { GoldRule } from './shared';

export default function InvestorContact() {
  const { scrollTo } = useSmoothScroll();
  const cards = [
    { icon: Mail, label: 'Email', value: irContact.email, href: `mailto:${irContact.email}?subject=${encodeURIComponent('Investor Relations enquiry')}` },
    { icon: Phone, label: 'Phone', value: irContact.phone.label, href: irContact.phone.href },
    { icon: MessageCircle, label: 'WhatsApp', value: irContact.whatsapp.label, href: waLink(irContact.whatsappText) },
  ];

  return (
    <footer id="ir-contact" aria-labelledby="ir-contact-title" className="relative overflow-clip bg-[linear-gradient(180deg,var(--surface)_0%,#efe6d9_100%)] pt-24 md:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[30%] left-1/2 h-[80vh] w-[120vw] -translate-x-1/2 rounded-[50%]" style={{ background: 'radial-gradient(closest-side, rgba(201,160,140,0.25), transparent)' }} />
      <div className="gutter relative">
        <SectionLabel index="10">Contact Investor Relations</SectionLabel>
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SplitWords as="h2" text={irContact.heading} className="text-[clamp(2.8rem,7.5vw,7rem)] leading-[0.98] font-semibold" />
          <GoldRule className="mt-6" />
            <span id="ir-contact-title" className="sr-only">
              Contact Investor Relations
            </span>
          </div>
          <div className="lg:justify-self-end">
            <Magnetic strength={0.3}>
              <a
                href="#ir-enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#ir-enquiry', { offset: -20 });
                }}
                className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-[#8c6452] px-8 py-4 text-[14.5px] md:text-[16px] font-semibold text-white shadow-[0_24px_60px_-20px_rgba(140,100,82,0.9)] transition-colors hover:bg-[#6e5248]"
              >
                <Send size={18} aria-hidden="true" /> Open the enquiry form
                <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08}>
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="group flex h-full flex-col rounded-3xl border border-line ir-spot ir-corners bg-white shadow-[0_24px_60px_-45px_rgba(81,65,59,0.4)] p-7 transition-colors duration-500 hover:border-[#c9a08c]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#8c6452] text-white transition-transform duration-500 group-hover:-rotate-12">
                  <c.icon size={18} aria-hidden="true" />
                </span>
                <span className="mt-6 text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">{c.label}</span>
                <span className="mt-1 text-xl font-semibold break-all">{c.value}</span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4">
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-line ir-spot ir-corners bg-white shadow-[0_24px_60px_-45px_rgba(81,65,59,0.4)] p-7 sm:flex-row sm:items-end">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">
                <MapPin size={13} className="text-[#8c6452]" aria-hidden="true" /> {irContact.office.name}
              </p>
              <address className="mt-3 leading-relaxed not-italic">
                {irContact.office.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <a href={irContact.office.directions} target="_blank" rel="noreferrer" className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[#8c6452] hover:text-[#8c6452]">
              Directions <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 border-t border-line pt-8">
          <p className="max-w-[110ch] text-[12px] leading-relaxed text-faint">
            <strong className="font-semibold text-muted">Disclaimer. </strong>
            {legalFooter}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <ul className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/60 px-4 py-2 text-sm transition-colors hover:border-[#8c6452]">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#8c6452]"
          >
            <ArrowLeft size={15} className="transition-transform duration-500 group-hover:-translate-x-1" aria-hidden="true" /> Back to the Chairman’s portfolio
          </a>
        </div>
      </div>

      <div className="relative mt-14">
        <SignOff phrases={[groupName]} className="text-[18vw] leading-[1.25] sm:text-[16vw]" />
      </div>

      <div className="gutter relative flex flex-col items-start justify-between gap-4 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center">
        <p className="flex items-center gap-3">
          <I5Mark className="h-7 w-auto" />© {new Date().getFullYear()} {groupName} · {site.legalName}
        </p>
        <p className="font-display italic">{site.tagline}</p>
        <button type="button" onClick={() => scrollTo(0)} className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/60 px-4 py-2 transition-colors hover:border-[#8c6452] hover:text-[#8c6452]">
          Back to top <ArrowUp size={14} className="transition-transform duration-500 group-hover:-translate-y-1" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
