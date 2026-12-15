import { useRef, type PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useFinePointer } from '../../hooks/useMedia';
import { EASE } from './motion';

/** Parked far off-screen, so no letter reacts until the pointer arrives. */
const AWAY = -9999;

/** One letter: flips up into place, carries the travelling light, and lifts as the pointer passes. */
function Letter({ char, index, pointer }: { char: string; index: number; pointer: MotionValue<number> }) {
  const ref = useRef<HTMLSpanElement>(null);
  const near = useTransform(pointer, (x) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box || x === AWAY) return 0;
    return Math.max(0, 1 - Math.abs(x - (box.left + box.width / 2)) / 170);
  });
  const lift = useSpring(near, { stiffness: 260, damping: 18, mass: 0.5 });
  const y = useTransform(lift, (v) => `${v * -0.11}em`);
  const scale = useTransform(lift, (v) => 1 + v * 0.07);
  return (
    <motion.span
      ref={ref}
      className="inline-block origin-bottom"
      variants={{
        hidden: { y: '1.1em', rotateX: -85, opacity: 0 },
        shown: { y: '0em', rotateX: 0, opacity: 1, transition: { duration: 1.1, delay: index * 0.035, ease: EASE } },
      }}
    >
      <motion.span className="sign-letter inline-block origin-bottom" style={{ y, scale, animationDelay: `${index * 0.09}s` }}>
        {char}
      </motion.span>
    </motion.span>
  );
}

/**
 * The oversized closing line of a page. Phrases glide in from opposite sides as the footer scrolls up,
 * a light runs through the letters, and a gold line draws itself underneath.
 * Phrases stack on phones and share one line from `sm` up.
 */
export default function SignOff({ phrases, className = '' }: { phrases: string[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const pointer = useMotionValue(AWAY);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.5 });
  const fromLeft = useTransform(progress, [0, 1], ['-9vw', '0vw']);
  const fromRight = useTransform(progress, [0, 1], ['9vw', '0vw']);

  const size = `font-display font-semibold tracking-[-0.02em] whitespace-nowrap ${className}`;
  if (reduce) {
    return (
      <div className="flex flex-col items-center justify-center sm:flex-row sm:gap-[2vw]">
        {phrases.map((p) => (
          <span key={p} className={`text-accent ${size}`}>
            {p}
          </span>
        ))}
      </div>
    );
  }

  let index = 0;
  return (
    <div
      ref={ref}
      className="relative overflow-hidden"
      onPointerMove={(e: PointerEvent) => fine && pointer.set(e.clientX)}
      onPointerLeave={() => pointer.set(AWAY)}
    >
      <span className="sr-only">{phrases.join(' ')}</span>
      <motion.div
        aria-hidden="true"
        className="flex flex-col items-center justify-center pt-[2vw] select-none sm:flex-row sm:gap-[2vw]"
        style={{ perspective: 900 }}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.35 }}
      >
        {phrases.map((phrase, p) => (
          <motion.span key={phrase} className={`block ${size}`} style={phrases.length > 1 ? { x: p % 2 ? fromRight : fromLeft } : undefined}>
            {phrase.split(' ').map((word, w) => (
              <span key={w} className="inline-block whitespace-nowrap not-last:mr-[0.2em]">
                {[...word].map((char, c) => (
                  <Letter key={c} char={char} index={index++} pointer={pointer} />
                ))}
              </span>
            ))}
          </motion.span>
        ))}
      </motion.div>
      <motion.span aria-hidden="true" className="sign-line mx-auto block h-px w-[86%]" style={{ scaleX: progress }} />
    </div>
  );
}
