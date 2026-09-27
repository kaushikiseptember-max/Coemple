import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const PRIMARY = {
  key: 'primary',
  lines: ['YOUR BUSINESS GROWTH TEAM,', 'powered by intelligence.'],
  accentLine: 1,
} as const;

const SECONDARY = {
  key: 'secondary',
  lines: ['Discover opportunities.', 'Engage customers.', 'Grow smarter.'],
  accentLine: 2,
} as const;

export const HeroHeadline: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState<'primary' | 'secondary'>('primary');

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setMode((current) => (current === 'primary' ? 'secondary' : 'primary'));
    }, 4200);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const state = mode === 'primary' ? PRIMARY : SECONDARY;

  return (
    <div className="relative mx-auto max-w-4xl min-h-[9.5rem] sm:min-h-[11.5rem] lg:min-h-[13.5rem]">
      <AnimatePresence mode="wait">
        <motion.h1
          key={state.key}
          initial={reduceMotion ? false : { opacity: 0, y: 12, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, filter: 'blur(6px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-[1.85rem] sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[#F7F7F9] leading-[1.12] text-balance"
        >
          {state.lines.map((line, index) => {
            const isAccent = index === state.accentLine;
            return (
              <span key={line} className="block">
                {isAccent ? (
                  <span className="relative inline-block">
                    <span
                      aria-hidden="true"
                      className="hero-accent-glow absolute -inset-x-2 -inset-y-1 rounded-md"
                    />
                    <span className="relative text-[#C9C1FF]">{line}</span>
                  </span>
                ) : (
                  line
                )}
              </span>
            );
          })}
        </motion.h1>
      </AnimatePresence>
    </div>
  );
};
