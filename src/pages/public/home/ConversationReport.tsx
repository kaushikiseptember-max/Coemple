import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { FadeIn, HomeSection } from './shared';
import { useScrollReveal } from './motion';

const PHASES = ['Conversation', 'Extract', 'Structure', 'Report'] as const;

const FIELDS = [
  { label: 'Name', value: 'Rahul Sharma' },
  { label: 'Company', value: 'ABC Retail' },
  { label: 'Requirement', value: 'E-commerce Website' },
  { label: 'Budget', value: '₹60,000–₹80,000' },
  { label: 'Timeline', value: '30 days' },
  { label: 'Intent', value: 'High' },
  { label: 'Next action', value: 'Human Follow-up' },
];

export const ConversationReport: React.FC = () => {
  const { ref, isInView } = useScrollReveal(0.25);
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!isInView || reduceMotion) return;
    const id = window.setInterval(() => {
      setPhase((current) => (current + 1) % PHASES.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [isInView, reduceMotion]);

  const visibleFields = reduceMotion ? FIELDS.length : Math.max(2, Math.ceil(((phase + 1) / PHASES.length) * FIELDS.length));

  return (
    <HomeSection id="reports" className="py-20 sm:py-28">
      <FadeIn className="max-w-2xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">Reports</p>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
          Every conversation becomes structured intelligence.
        </h2>
      </FadeIn>

      <div ref={ref} className="flex flex-wrap gap-2 mb-6">
        {PHASES.map((item, index) => (
          <span
            key={item}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
              index === (reduceMotion ? PHASES.length - 1 : phase)
                ? 'bg-[rgba(143,124,255,0.16)] text-[#C9C1FF]'
                : 'text-[#71717A]'
            }`}
          >
            {item}
            {index < PHASES.length - 1 ? ' →' : ''}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[340px]">
        <div className="rounded-2xl border border-[#27272F] bg-[#141417] p-5">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#71717A] mb-4">Customer conversation</p>
          <div className="space-y-3 text-sm leading-relaxed">
            <p className="text-[#A1A1AA]">
              <span className="text-[#8F7CFF] font-semibold">Rahul Sharma:</span> We need an e-commerce website live in 30 days. Budget is around ₹60,000 to ₹80,000.
            </p>
            <p className="text-[#A1A1AA]">
              <span className="text-[#8F7CFF] font-semibold">CoEmple:</span> I will capture the requirement, timeline and budget for your sales executive.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#27272F] bg-[#141417] p-5">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#71717A] mb-4">Structured information</p>
          <dl className="space-y-2.5">
            {FIELDS.slice(0, visibleFields).map((field) => (
              <div key={field.label} className="flex items-baseline justify-between gap-4 border-b border-[#27272F] pb-2">
                <dt className="text-xs text-[#71717A]">{field.label}</dt>
                <dd className="text-xs font-medium text-[#F7F7F9] text-right">{field.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </HomeSection>
  );
};
