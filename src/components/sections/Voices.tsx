import { Quote } from 'lucide-react';
import { testimonials, type Testimonial } from '../../data/testimonials';
import { SectionLabel, SplitWords } from '../ui/motion';

function Card({ t }: { t: Testimonial }) {
  return (
    <figure className="mx-3 flex w-[min(82vw,420px)] shrink-0 flex-col justify-between rounded-[24px] border border-line bg-surface p-7 whitespace-normal transition-colors duration-500 hover:border-accent/60">
      <Quote size={22} className="text-accent" aria-hidden="true" />
      <blockquote className="mt-5 text-[14.5px] md:text-[16px] leading-relaxed">{t.quote}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-bg font-semibold text-accent-text">{t.name.replace(/^(Mr|Mrs|Ms|Md)\.\s*/, '').charAt(0)}</span>
        <span>
          <span className="block font-medium">{t.name}</span>
          <span className="block text-sm text-muted">
            {t.division === 'builders' ? 'i5 Builders' : 'i5 Housing & Properties'}
            {t.place ? ` · ${t.place}` : ''}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Voices() {
  const half = Math.ceil(testimonials.length / 2);
  const rows = [testimonials.slice(0, half), testimonials.slice(half)];
  return (
    <section id="voices" aria-labelledby="voices-title" className="relative overflow-hidden py-28 md:py-36">
      <div className="gutter">
        <SectionLabel index="08">Voices</SectionLabel>
        <SplitWords as="h2" text="Trust, in their _own words._" className="mt-8 text-[clamp(2.7rem,6.8vw,6.4rem)] leading-[0.95] font-semibold tracking-[-0.025em]" />
        <span id="voices-title" className="sr-only">
          Customer testimonials
        </span>
      </div>
      <div className="mt-14 space-y-6 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        {rows.map((row, r) => (
          <div key={r} className="marquee-host overflow-hidden">
            <div className={`marquee flex w-max items-stretch ${r === 1 ? 'marquee-reverse' : ''}`} style={{ ['--marquee-duration' as string]: `${row.length * 9}s` }}>
              {[...row, ...row].map((t, i) => (
                <div key={i} aria-hidden={i >= row.length ? 'true' : undefined} className="flex">
                  <Card t={t} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
