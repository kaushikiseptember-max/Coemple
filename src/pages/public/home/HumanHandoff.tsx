import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FadeIn, HomeSection } from './shared';
import { useScrollReveal } from './motion';

const STATUSES = [
  { id: 'ai', label: 'AI ACTIVE', note: 'Early conversation and research stay with the system.' },
  { id: 'intent', label: 'HIGH INTENT DETECTED', note: 'Budget, timeline and a clear next step are in place.' },
  { id: 'handoff', label: 'HUMAN HANDOFF', note: 'Context is packaged so a person does not start from zero.' },
  { id: 'human', label: 'SALES EXECUTIVE', note: 'People close the relationship. The system stays in support.' },
];

export const HumanHandoff: React.FC = () => {
  const { ref, isInView } = useScrollReveal(0.3);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!isInView || reduceMotion) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % STATUSES.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [isInView, reduceMotion]);

  const status = STATUSES[reduceMotion ? STATUSES.length - 1 : active];

  return (
    <HomeSection id="handoff" className="py-20 sm:py-28">
      <FadeIn className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">Human handoff</p>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
          AI can start the conversation. People close the relationship.
        </h2>
      </FadeIn>

      <div ref={ref} className="rounded-2xl border border-[#27272F] bg-[#141417] p-6 sm:p-10 min-h-[240px]">
        <div className="flex flex-wrap justify-center gap-2">
          {STATUSES.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(index)}
              className={`rounded-full px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-wide border ${
                (reduceMotion ? index === STATUSES.length - 1 : index === active)
                  ? 'border-[rgba(143,124,255,0.4)] bg-[rgba(143,124,255,0.14)] text-[#C9C1FF]'
                  : 'border-[#27272F] text-[#71717A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={status.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-8 text-center text-sm sm:text-base text-[#A1A1AA] max-w-xl mx-auto"
          >
            {status.note}
          </motion.p>
        </AnimatePresence>
      </div>
    </HomeSection>
  );
};
