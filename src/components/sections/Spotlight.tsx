import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { videoCategories, videos, ytThumb, type VideoCategory } from '../../data/media';
import { partnership } from '../../data/portfolio';
import { md } from '../../data/leadership';
import { founderSocials } from '../../data/company';
import { useOverlays } from '../Overlays';
import { EASE, Img, Reveal, SectionLabel, SplitWords, Tilt } from '../ui/motion';

function VideoTile({ id, title, meta, big = false }: { id: string; title: string; meta?: string; big?: boolean }) {
  const { openVideo } = useOverlays();
  return (
    <button type="button" data-cursor="play" onClick={() => openVideo({ id, title })} className="group block w-full text-left" aria-label={`Play video: ${title}`}>
      <div className={`relative overflow-hidden bg-surface-2 ${big ? 'aspect-[16/10] rounded-[24px]' : 'aspect-video rounded-[14px] sm:rounded-[24px]'}`}>
        <Img src={ytThumb(id, big ? 'sd' : 'hq')} fallback={ytThumb(id, 'hq')} alt="" className="h-full w-full scale-[1.02] object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10" />
        <span className={`absolute grid place-items-center rounded-full bg-accent text-on-accent transition-transform duration-500 group-hover:scale-110 ${big ? 'top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 sm:h-24 sm:w-24' : 'top-2 right-2 h-8 w-8 sm:top-4 sm:right-4 sm:h-11 sm:w-11'}`}>
          {big && <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />}
          <Play size={big ? 26 : 14} className="relative translate-x-[2px]" fill="currentColor" />
        </span>
        {big && (
          <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6 md:p-8">
            <p className="font-mono text-[11px] tracking-[0.2em] text-white/70 uppercase">Documentary · Featured</p>
            <p className="mt-2 max-w-[24ch] font-display text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.02] font-semibold">{title}</p>
          </div>
        )}
      </div>
      {!big && (
        <div className="mt-2 sm:mt-3">
          {meta && <p className="truncate font-mono text-[9px] tracking-[0.14em] text-faint uppercase sm:text-[10px] sm:tracking-[0.2em]">{meta}</p>}
          <p className="mt-1 line-clamp-3 text-[13px] leading-snug font-medium transition-colors group-hover:text-accent-text sm:line-clamp-none sm:text-base">{title}</p>
        </div>
      )}
    </button>
  );
}

export default function Spotlight() {
  const [cat, setCat] = useState<VideoCategory | 'All'>('All');
  const list = videos.filter((v) => v.id !== md.messageVideo && (cat === 'All' || v.category === cat)).slice(0, 6);
  const fmt = (d?: string) => (d ? new Date(d).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : undefined);

  return (
    <section id="spotlight" aria-labelledby="spotlight-title" className="gutter relative py-28 md:py-40">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <SectionLabel index="07">In the Spotlight</SectionLabel>
          <SplitWords as="h2" text="On stage, on screen, _on site._" className="mt-8 text-[clamp(2.7rem,6.8vw,6.4rem)] leading-[0.95] font-semibold tracking-[-0.025em]" />
          <span id="spotlight-title" className="sr-only">
            Videos and media
          </span>
        </div>
        <a href={founderSocials.find((s) => s.name === 'YouTube')!.href} target="_blank" rel="noreferrer" className="group inline-flex w-fit items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-accent">
          YouTube channel <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" />
        </a>
      </div>

      <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 lg:grid-cols-[1.55fr_1fr]">
        <Reveal>
          <VideoTile id={md.messageVideo} title="The Untold Success Story of Rtn. P. Prasad" big />
        </Reveal>
        <Reveal delay={0.15}>
          <Tilt className="h-full rounded-[24px]">
            <article className="relative h-full min-h-[260px] overflow-hidden rounded-[24px] sm:min-h-[420px] border border-line bg-surface">
              <Img src={partnership.image.src} alt={partnership.image.alt} className="absolute inset-0 h-full w-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6 md:p-8">
                <span className="inline-block rounded-full bg-accent px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-on-accent uppercase">{partnership.role}</span>
                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.015em] sm:text-4xl">{partnership.title}</h3>
                <p className="font-serif text-lg text-white/80 italic">{partnership.edition}</p>
                <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-white/75">{partnership.text}</p>
              </div>
            </article>
          </Tilt>
        </Reveal>
      </div>

      <LayoutGroup>
        <div className="no-scrollbar -mx-[clamp(16px,4.5vw,72px)] mt-12 flex gap-2 overflow-x-auto px-[clamp(16px,4.5vw,72px)] sm:mt-16" role="tablist" aria-label="Video categories">
          {(['All', ...videoCategories] as const).map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`relative shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${cat === c ? 'border-transparent text-on-accent' : 'border-line text-muted hover:text-fg'}`}
            >
              {cat === c && <motion.span layoutId="video-tab" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((v, i) => (
              <motion.div
                key={v.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.6, delay: i * 0.04, ease: EASE }}
              >
                <VideoTile id={v.id} title={v.title} meta={[v.category, fmt(v.date)].filter(Boolean).join(' · ')} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </section>
  );
}
