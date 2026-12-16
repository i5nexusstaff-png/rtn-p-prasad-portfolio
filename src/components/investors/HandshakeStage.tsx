import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Mail, Phone, RotateCcw, X } from 'lucide-react';
import { useScrollLock } from '../../hooks/smoothScroll';
import { irContact } from '../../data/investors';
import { EASE } from '../ui/motion';
import HandshakeVideo from './HandshakeVideo';

export type StageStatus = 'sending' | 'success' | 'error';
export default function HandshakeStage({
  status,
  name,
  reference,
  error,
  onClose,
  onRetry,
}: {
  status: StageStatus;
  name: string;
  reference: string;
  error: string;
  onClose: () => void;
  onRetry: () => void;
}) {
  useScrollLock(true);
  // Which outcome the handshake has finished acting out; the message for it shows from then on.
  const [settledFor, setSettledFor] = useState<StageStatus | null>(null);
  const [copied, setCopied] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const primary = useRef<HTMLButtonElement>(null);

  const settled = settledFor === status && status !== 'sending';
  const view = settled ? status : status === 'success' ? 'receiving' : 'sending';
  useEffect(() => {
    if (settled) primary.current?.focus();
    else dialog.current?.focus();
  }, [settled]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && status !== 'sending') {
      e.stopPropagation();
      onClose();
    }
    if (e.key === 'Tab' && dialog.current) {
      const f = dialog.current.querySelectorAll<HTMLElement>('button, a[href]');
      if (!f.length) return e.preventDefault();
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const first = name.trim().split(/\s+/)[0] || 'there';
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the reference stays visible to copy by hand */
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[130] flex items-center justify-center overflow-x-hidden overflow-y-auto bg-[#f7f2ef]/85 p-4 backdrop-blur-xl sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 55% at 50% 40%, rgba(201,160,140,0.22), transparent 70%)' }} />
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ir-stage-title"
        aria-describedby="ir-stage-desc"
        tabIndex={-1}
        onKeyDown={onKey}
        style={{ outline: 'none' }}
        className="relative flex w-full max-w-2xl flex-col items-center rounded-[32px] border border-line bg-white px-5 pt-5 pb-8 text-center text-fg shadow-[0_60px_120px_-50px_rgba(81,65,59,0.5)] outline-none sm:px-10 sm:pt-8 sm:pb-10"
      >
        {status !== 'sending' && (
          <button type="button" onClick={onClose} aria-label="Close" className="absolute top-3 right-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-fg transition-colors hover:border-[#8c6452] hover:text-[#8c6452] sm:top-4 sm:right-4">
            <X size={18} aria-hidden="true" />
          </button>
        )}

        <HandshakeVideo status={status === 'sending' ? 'connecting' : status} onSettled={setSettledFor} className="mt-8 sm:mt-6" />

        <div aria-live="polite" className="mt-7 min-h-[200px] w-full">
          {view === 'sending' || view === 'receiving' ? (
            <motion.div key="sending" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <p className="text-[11px] font-semibold tracking-[0.26em] text-[#9c7260] uppercase">{view === 'sending' ? 'Sending securely' : 'Received'}</p>
              <h2 id="ir-stage-title" className="mt-3 text-[clamp(1.7rem,3.6vw,2.6rem)] leading-tight font-semibold">
                {view === 'sending' ? 'Connecting you with Investor Relations' : 'It’s a handshake.'}
                {view === 'sending' && (
                  <span aria-hidden="true" className="inline-flex w-8 justify-start">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}>
                        .
                      </motion.span>
                    ))}
                  </span>
                )}
              </h2>
              <p id="ir-stage-desc" className="mx-auto mt-3 max-w-[44ch] text-[14px] md:text-[15px] text-muted">
                {view === 'sending' ? 'Please keep this window open for a moment.' : 'Your enquiry has reached our team.'}
              </p>
            </motion.div>
          ) : view === 'success' ? (
            <motion.div key="done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
              <p className="inline-flex items-center gap-2 rounded-full bg-[#7bb662]/15 px-3 py-1 text-[12px] font-semibold tracking-[0.14em] text-[#3f7f2a] uppercase">
                <Check size={14} aria-hidden="true" /> Enquiry received
              </p>
              <h2 id="ir-stage-title" className="mt-4 text-[clamp(1.9rem,4vw,3rem)] leading-tight font-semibold">
                Thank you, {first}. <span className="gilded font-serif italic">Let’s grow together.</span>
              </h2>
              <p id="ir-stage-desc" className="mx-auto mt-4 max-w-[50ch] text-[14px] md:text-[15px] leading-relaxed text-muted">
                Your enquiry has reached the i5 Groups Investor Relations team. A member of the team will contact you using the details you shared.
              </p>
              {reference && (
                <div className="mt-5 inline-flex items-center gap-3 rounded-2xl border border-line bg-[#ffffff] py-2 pr-2 pl-4 text-[14px]">
                  <span className="text-muted">Reference</span>
                  <span className="font-semibold tracking-wider tabular-nums">{reference}</span>
                  <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-xl bg-[#8c6452]/10 px-3 py-1.5 text-[12px] font-semibold text-[#8c6452] transition-colors hover:bg-[#8c6452]/20">
                    {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              )}
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button ref={primary} type="button" onClick={onClose} className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#8c6452] px-7 py-3 text-[14px] md:text-[15px] font-semibold text-white transition-colors hover:bg-[#6e5248]">
                  Done
                  <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="error" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
              <p className="text-[11px] font-semibold tracking-[0.26em] text-[#8c6452] uppercase">Not sent</p>
              <h2 id="ir-stage-title" className="mt-3 text-[clamp(1.7rem,3.6vw,2.6rem)] leading-tight font-semibold">
                Your enquiry hasn’t reached us yet.
              </h2>
              <p id="ir-stage-desc" role="alert" className="mx-auto mt-3 max-w-[50ch] text-[14px] md:text-[15px] leading-relaxed text-muted">
                {error} Your details are still in the form.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button ref={primary} type="button" onClick={onRetry} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#8c6452] px-6 py-3 text-[14px] md:text-[15px] font-semibold text-white transition-colors hover:bg-[#6e5248]">
                  <RotateCcw size={16} aria-hidden="true" /> Review and try again
                </button>
                <a href={`mailto:${irContact.email}?subject=${encodeURIComponent('Investor enquiry')}`} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-6 py-3 text-[14px] md:text-[15px] font-semibold transition-colors hover:border-[#8c6452] hover:text-[#8c6452]">
                  <Mail size={16} aria-hidden="true" /> Email us
                </a>
                <a href={irContact.phone.href} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-6 py-3 text-[14px] md:text-[15px] font-semibold transition-colors hover:border-[#8c6452] hover:text-[#8c6452]">
                  <Phone size={16} aria-hidden="true" /> {irContact.phone.label}
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
