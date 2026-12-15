import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, MessageCircle, Phone, X } from 'lucide-react';
import { useScrollLock } from '../../hooks/smoothScroll';
import { irContact } from '../../data/investors';
import { waLink } from '../../data/company';
import { EASE } from '../ui/motion';

/** Emoji drifting up on either side of the greeting, clear of the text: position across the card, size, start delay and time to rise. */
const FLOATING = [
  { e: '✨', left: '8%', size: 20, delay: 0.2, dur: 5.5 },
  { e: '💌', left: '20%', size: 24, delay: 1.8, dur: 6.5 },
  { e: '😊', left: '30%', size: 20, delay: 3.4, dur: 6 },
  { e: '🌟', left: '68%', size: 20, delay: 1.1, dur: 6.2 },
  { e: '🤝', left: '79%', size: 24, delay: 2.7, dur: 6.8 },
  { e: '✨', left: '90%', size: 18, delay: 4, dur: 5.6 },
];

const STEPS = [
  { e: '📩', label: 'Enquiry received' },
  { e: '⏳', label: 'Please wait' },
  { e: '📞', label: 'Our MD talks to you' },
];

const rise = (delay: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: EASE } });

/** Shown when someone who has already sent an enquiry tries again: thanks them and asks them to wait for the reply. */
export default function AlreadySentPopup({ name, reference, onClose }: { name: string; reference: string; onClose: () => void }) {
  useScrollLock(true);
  const dialog = useRef<HTMLDivElement>(null);
  const primary = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => primary.current?.focus({ preventScroll: true }), []);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
    }
    if (e.key !== 'Tab' || !dialog.current) return;
    const f = dialog.current.querySelectorAll<HTMLElement>('button, a[href]');
    const edge = e.shiftKey ? f[0] : f[f.length - 1];
    if (document.activeElement === edge) {
      e.preventDefault();
      (e.shiftKey ? f[f.length - 1] : f[0]).focus();
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the reference stays visible to copy by hand */
    }
  };

  const first = name.trim().split(/\s+/)[0];

  return (
    <motion.div
      className="fixed inset-0 z-[130] flex overflow-x-hidden overflow-y-auto bg-[#2b211d]/55 p-4 backdrop-blur-md sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ir-already-title"
        aria-describedby="ir-already-desc"
        onKeyDown={onKey}
        className="relative m-auto w-full max-w-lg overflow-hidden rounded-[32px] border border-line bg-[var(--ir-panel)] px-5 pt-10 pb-7 text-center text-fg shadow-[0_60px_120px_-40px_rgba(43,33,29,0.7)] sm:px-10 sm:pb-9"
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95, transition: { duration: 0.25 } }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-64" style={{ background: 'radial-gradient(60% 80% at 50% 20%, rgba(201,160,140,0.32), transparent)' }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[152px] overflow-hidden motion-reduce:hidden">
          {FLOATING.map((f, i) => (
            <motion.span
              key={i}
              className="absolute bottom-0 leading-none"
              style={{ left: f.left, fontSize: f.size }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: [0, 0.9, 0.9, 0], y: [20, -30, -90, -135], rotate: [0, 12, -10, 8] }}
              transition={{ duration: f.dur, delay: f.delay, repeat: Infinity, ease: 'linear' }}
            >
              {f.e}
            </motion.span>
          ))}
        </div>

        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-3 right-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-line bg-[var(--ir-panel)] transition-colors hover:border-[#8c6452] hover:text-[#8c6452]">
          <X size={18} aria-hidden="true" />
        </button>

        {/* a vanakkam that bows, with rings spreading out behind it */}
        <div aria-hidden="true" className="relative mx-auto grid h-28 w-28 place-items-center">
          {[0, 1].map((i) => (
            <motion.span
              key={i}
              className="absolute inset-0 rounded-full border border-[#c9a08c] motion-reduce:hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.6], opacity: [0.7, 0] }}
              transition={{ duration: 2.6, delay: 0.5 + i * 1.3, repeat: Infinity, ease: 'easeOut' }}
            />
          ))}
          <motion.span
            className="grid h-24 w-24 place-items-center rounded-full bg-white text-[52px] leading-none shadow-[0_20px_45px_-18px_rgba(81,65,59,0.6)]"
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 13, delay: 0.15 }}
          >
            <motion.span className="block origin-bottom" animate={{ rotate: [0, -9, 9, -5, 0], y: [0, 3, 0, 2, 0] }} transition={{ duration: 1.8, delay: 0.9, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}>
              🙏
            </motion.span>
          </motion.span>
        </div>

        <motion.h2 {...rise(0.25)} id="ir-already-title" className="relative mt-6 text-[clamp(1.7rem,5vw,2.4rem)] leading-tight font-semibold">
          {first ? `Thank you, ${first}!` : 'Thank you!'} <span className="gilded font-serif italic">You’ve already sent us an enquiry.</span>
        </motion.h2>
        <motion.p {...rise(0.35)} id="ir-already-desc" className="relative mx-auto mt-3 max-w-[40ch] text-[16px] leading-relaxed text-muted">
          Please wait a little. Our MD will reply and talk to you personally. <span aria-hidden="true">😊</span>
        </motion.p>

        <ol className="relative mt-7 grid grid-cols-3 gap-2">
          <span aria-hidden="true" className="absolute top-6 right-[16.6%] left-[16.6%] h-[2px] rounded-full bg-line">
            <motion.span className="block h-full origin-left rounded-full bg-[#8c6452]" initial={{ scaleX: 0 }} animate={{ scaleX: 0.5 }} transition={{ duration: 1, delay: 0.8, ease: EASE }} />
          </span>
          {STEPS.map((s, i) => (
            <motion.li key={s.label} {...rise(0.5 + i * 0.15)} className="relative flex flex-col items-center gap-2">
              <span aria-hidden="true" className={`grid h-12 w-12 place-items-center rounded-full border-2 bg-[var(--ir-panel)] text-[22px] leading-none ${i < 2 ? 'border-[#8c6452]' : 'border-line'}`}>
                <motion.span className="block" animate={i === 1 ? { rotate: [0, 180, 180] } : undefined} transition={i === 1 ? { duration: 2.4, times: [0, 0.4, 1], repeat: Infinity, ease: 'easeInOut' } : undefined}>
                  {s.e}
                </motion.span>
              </span>
              <span className={`text-[12px] leading-snug font-semibold sm:text-[13px] ${i < 2 ? '' : 'text-muted'}`}>{s.label}</span>
            </motion.li>
          ))}
        </ol>

        {reference && (
          <motion.div {...rise(0.9)} className="relative mt-6 flex items-center justify-between gap-2 rounded-2xl border border-dashed border-[#c9a08c] bg-[#c9a08c]/12 py-2.5 pr-2.5 pl-4 text-left">
            <p>
              <span className="block text-[12px] text-muted">
                <span aria-hidden="true">🎫</span> Your reference ID
              </span>
              <strong className="mt-0.5 block text-[15px] leading-tight font-semibold tracking-wide sm:text-[18px] sm:tracking-wider whitespace-nowrap tabular-nums">{reference}</strong>
            </p>
            <button type="button" onClick={copy} aria-label={copied ? 'Reference ID copied' : 'Copy reference ID'} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-[#8c6452]/12 px-3 text-[13px] font-semibold text-[#8c6452] transition-colors hover:bg-[#8c6452]/20">
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </motion.div>
        )}

        <motion.div {...rise(0.95)} className="relative mt-6">
          <button ref={primary} type="button" onClick={onClose} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#8c6452] px-7 py-3 text-[15px] font-semibold text-white transition-[background-color,transform] hover:bg-[#6e5248] active:scale-[0.98]">
            Okay, I’ll wait <span aria-hidden="true">👍</span>
          </button>
          <p className="mt-4 text-[13px] text-muted">Is it urgent?</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <a href={irContact.phone.href} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[14px] font-semibold transition-colors hover:border-[#8c6452] hover:text-[#8c6452]">
              <Phone size={15} aria-hidden="true" /> Call us
            </a>
            <a href={waLink(irContact.whatsappText)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[14px] font-semibold transition-colors hover:border-[#8c6452] hover:text-[#8c6452]">
              <MessageCircle size={15} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
