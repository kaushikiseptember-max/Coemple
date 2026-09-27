import React from 'react';
import { FadeIn, HomeSection } from './shared';

const STEPS = ['Lead', 'Research', 'AI conversation', 'Requirement collection', 'Qualification', 'Human handoff'];

const MESSAGES = [
  { who: 'AI', text: 'Rahul, we work with retail teams launching storefronts before festival season. Is this still a priority for ABC Retail?' },
  { who: 'Rahul Sharma', text: 'Yes. We need to be live in 30 days. Looking at ₹60,000–₹80,000.' },
  { who: 'AI', text: 'Understood. I will prepare a brief for a sales executive with timeline, budget and storefront scope.' },
];

export const AISalesWorkflow: React.FC = () => {
  return (
    <HomeSection id="product-workflow" className="py-20 sm:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">AI sales workflow</p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
            Let AI handle the repetitive beginning of the sales process.
          </h2>
          <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed max-w-md">
            Early research, first conversations and requirement capture stay structured. People step in when the conversation needs judgment.
          </p>
          <ol className="mt-8 space-y-2">
            {STEPS.map((step, index) => (
              <li key={step} className="flex items-center gap-3 text-sm text-[#F7F7F9]">
                <span className="w-6 text-[11px] font-semibold text-[#8F7CFF] mono-num">{String(index + 1).padStart(2, '0')}</span>
                {step}
              </li>
            ))}
          </ol>
        </FadeIn>

        <FadeIn delay={0.1} className="rounded-2xl border border-[#27272F] bg-[#141417] overflow-hidden min-h-[380px]">
          <div className="flex items-center justify-between border-b border-[#27272F] px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-[#F7F7F9]">ABC Retail</p>
              <p className="text-[11px] text-[#71717A]">Lead · Rahul Sharma</p>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-[#C9C1FF]">CRM thread</span>
          </div>
          <div className="p-4 space-y-3">
            {MESSAGES.map((message) => (
              <div
                key={message.text}
                className={`max-w-[90%] rounded-lg border border-[#27272F] px-3 py-2 text-xs leading-relaxed ${
                  message.who === 'AI' ? 'bg-[#1A1A1F] text-[#A1A1AA]' : 'ml-auto bg-[rgba(143,124,255,0.08)] text-[#F7F7F9]'
                }`}
              >
                <span className="block text-[10px] font-semibold uppercase tracking-wide text-[#8F7CFF] mb-1">{message.who}</span>
                {message.text}
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </HomeSection>
  );
};
