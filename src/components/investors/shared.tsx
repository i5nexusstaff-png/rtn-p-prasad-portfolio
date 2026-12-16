import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import {
  Building2,
  CalendarClock,
  Compass,
  FileText,
  FolderCheck,
  Globe2,
  GitMerge,
  Handshake,
  HardHat,
  Home,
  Layers,
  MapPinned,
  MessagesSquare,
  Route as RouteIcon,
  Scale,
  ShieldCheck,
  TrendingUp,
  UserRound,
  Users,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { useSmoothScroll } from '../../hooks/smoothScroll';
import type { InterestArea, InvestorCategory } from '../../lib/investor/enquiry';
import { motion } from 'framer-motion';
import { EASE, SectionLabel, SplitWords } from '../ui/motion';

export const ICONS: Record<string, LucideIcon> = {
  building: Building2,
  calendar: CalendarClock,
  compass: Compass,
  file: FileText,
  folder: FolderCheck,
  globe: Globe2,
  handshake: Handshake,
  hardhat: HardHat,
  home: Home,
  layers: Layers,
  map: MapPinned,
  merge: GitMerge,
  message: MessagesSquare,
  route: RouteIcon,
  scale: Scale,
  shield: ShieldCheck,
  trending: TrendingUp,
  user: UserRound,
  users: Users,
  video: Video,
};

/** A gold ornament (rule, diamond, rule) that draws itself in under a section headline. */
export function GoldRule({ align = 'left', className = '' }: { align?: 'left' | 'center'; className?: string }) {
  const draw = { initial: { scaleX: 0 }, whileInView: { scaleX: 1 }, viewport: { once: true, margin: '0px 0px -8% 0px' } };
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''} ${className}`}>
      {align === 'center' && <motion.span {...draw} transition={{ duration: 1.2, delay: 0.35, ease: EASE }} className="h-px w-20 origin-right bg-gradient-to-l from-[#c9a08c] to-transparent" />}
      <motion.span
        initial={{ scale: 0, rotate: 0 }}
        whileInView={{ scale: 1, rotate: 45 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
        className="relative h-2.5 w-2.5 border border-[#b68b78] bg-[#ffffff]"
      >
        <span className="absolute inset-[2px] bg-[#8c6452]" />
      </motion.span>
      <motion.span {...draw} transition={{ duration: 1.4, delay: 0.35, ease: EASE }} className="h-px w-28 origin-left bg-gradient-to-r from-[#c9a08c] via-[#ecdcd3] to-transparent md:w-40" />
    </div>
  );
}

/** Section heading: a numbered label and a headline whose `_words_` are set as accents. */
export function IrHeading({ index, label, text, id, className = '', align = 'left' }: { index: string; label: string; text: string; id: string; className?: string; align?: 'left' | 'center' }) {
  return (
    <div className={`${align === 'center' ? 'flex flex-col items-center text-center' : ''} ${className}`}>
      <SectionLabel index={index}>{label}</SectionLabel>
      <SplitWords as="h2" text={text} className="mt-7 max-w-[20ch] text-[clamp(2.3rem,5.2vw,4.6rem)] leading-[1.04] font-semibold" stagger={0.045} />
      <GoldRule align={align} className="mt-6" />
      <span id={id} className="sr-only">
        {text.replace(/_/g, '')}
      </span>
    </div>
  );
}

type Preset = { category?: InvestorCategory; interests?: InterestArea[]; nonce: number };
const EnquiryCtx = createContext<{ preset: Preset | null; startEnquiry: (p?: Omit<Preset, 'nonce'>) => void } | null>(null);

/** Lets any card open the enquiry form with a category already chosen. */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [preset, setPreset] = useState<Preset | null>(null);
  const { scrollTo } = useSmoothScroll();
  const startEnquiry = useCallback(
    (p: Omit<Preset, 'nonce'> = {}) => {
      setPreset({ ...p, nonce: Date.now() });
      scrollTo('#ir-enquiry', { offset: -20 });
      window.setTimeout(() => {
        // if lazy content above loaded during the glide and moved the form, finish the trip
        const top = document.getElementById('ir-enquiry')?.getBoundingClientRect().top ?? 0;
        if (Math.abs(top) > 60) scrollTo('#ir-enquiry', { offset: -20 });
        document.getElementById('ir-fullName')?.focus({ preventScroll: true });
      }, 1500);
    },
    [scrollTo],
  );
  return <EnquiryCtx.Provider value={{ preset, startEnquiry }}>{children}</EnquiryCtx.Provider>;
}

export function useEnquiry() {
  const c = useContext(EnquiryCtx);
  if (!c) throw new Error('useEnquiry must be used inside EnquiryProvider');
  return c;
}

/** Primary and secondary pill buttons in the investor palette. */
export const btnPrimary =
  'ir-shine group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#8c6452] px-7 py-3.5 text-[14px] md:text-[15px] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(140,100,82,0.95)] transition-[background-color,transform] duration-300 hover:bg-[#6e5248] active:scale-[0.98]';
export const btnGhost =
  'group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-line px-7 py-3.5 text-[14px] md:text-[15px] font-semibold transition-colors duration-300 hover:border-accent hover:text-accent-text';
