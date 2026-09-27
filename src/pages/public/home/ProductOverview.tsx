import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FadeIn, HomeSection } from './shared';
import { cn } from '../../../lib/utils';

const STAGES = [
  { id: 'discover', label: 'DISCOVER', copy: 'Surface businesses that match the services you sell, using available public and operational signals.' },
  { id: 'filter', label: 'FILTER', copy: 'Rank what is relevant against your criteria so the team is not working from an unsorted list.' },
  { id: 'engage', label: 'ENGAGE', copy: 'Start context-aware outreach without rewriting the same introduction for every prospect.' },
  { id: 'qualify', label: 'QUALIFY', copy: 'Collect requirement, budget and timeline so intent is visible before a human spends time.' },
  { id: 'handoff', label: 'HANDOFF', copy: 'Pass high-intent conversations to a person with the context already structured.' },
  { id: 'propose', label: 'PROPOSE', copy: 'Turn captured requirements into a reviewable proposal instead of starting from a blank page.' },
  { id: 'convert', label: 'CONVERT', copy: 'Record the outcome so closed work is connected to the path that produced it.' },
  { id: 'analyze', label: 'ANALYZE', copy: 'See which sources, people and stages are actually producing revenue.' },
];

export const ProductOverview: React.FC = () => {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const stage = STAGES[active];

  return (
    <HomeSection id="product-overview" className="py-20 sm:py-28">
      <FadeIn className="max-w-2xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">What CoEmple does</p>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
          One system for the work between opportunity and outcome.
        </h2>
        <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
          Opportunity, intelligence, people, workflows, data and revenue sit in one connected path — not six disconnected tools.
        </p>
      </FadeIn>

      <div className="hidden lg:flex items-center gap-1 overflow-x-auto pb-2">
        {STAGES.map((item, index) => (
          <React.Fragment key={item.id}>
            <button
              type="button"
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              className={cn(
                'shrink-0 rounded-full px-3 py-2 text-[11px] font-semibold tracking-wide transition-colors',
                active === index
                  ? 'bg-[rgba(143,124,255,0.16)] text-[#C9C1FF] border border-[rgba(143,124,255,0.35)]'
                  : 'text-[#71717A] border border-transparent hover:text-[#F7F7F9]'
              )}
            >
              {item.label}
            </button>
            {index < STAGES.length - 1 && <span className="text-[#3F3F4E] text-xs">→</span>}
          </React.Fragment>
        ))}
      </div>

      <div className="lg:hidden grid grid-cols-2 sm:grid-cols-4 gap-2">
        {STAGES.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              'rounded-lg border px-2 py-2 text-[10px] font-semibold tracking-wide',
              active === index
                ? 'border-[rgba(143,124,255,0.35)] text-[#C9C1FF] bg-[rgba(143,124,255,0.12)]'
                : 'border-[#27272F] text-[#A1A1AA]'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={stage.id}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.35 }}
          className="mt-6 rounded-2xl border border-[#27272F] bg-[#141417] p-6 sm:p-8 min-h-[140px]"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#8F7CFF]">{stage.label}</p>
          <p className="mt-3 text-sm sm:text-base text-[#F7F7F9] leading-relaxed max-w-2xl">{stage.copy}</p>
        </motion.div>
      </AnimatePresence>
    </HomeSection>
  );
};
