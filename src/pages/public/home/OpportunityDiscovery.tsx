import React from 'react';
import { FadeIn, HomeSection } from './shared';

const FUNNEL = [
  { label: 'Opportunities discovered', value: '2,000' },
  { label: 'Relevant', value: '420' },
  { label: 'High-priority', value: '73' },
  { label: 'Strong opportunities', value: '21' },
];

export const OpportunityDiscovery: React.FC = () => {
  return (
    <HomeSection id="discovery" className="py-20 sm:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">Opportunity discovery</p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
            Find opportunities worth pursuing.
          </h2>
          <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed max-w-md">
            CoEmple helps businesses identify and prioritize opportunities using available data and business-defined criteria. The team starts with a ranked list, not an unsorted pile.
          </p>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">Illustrative example.</p>
        </FadeIn>

        <FadeIn delay={0.1} className="rounded-2xl border border-[#27272F] bg-[#141417] p-6 min-h-[320px]">
          <div className="space-y-3">
            {FUNNEL.map((row, index) => (
              <div key={row.label} className="rounded-xl border border-[#27272F] bg-[#1A1A1F] px-4 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#A1A1AA]">{row.label}</span>
                  <span className="text-lg font-semibold text-[#F7F7F9] mono-num">{row.value}</span>
                </div>
                <div className="mt-2 h-1 rounded-full bg-[#27272F] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#8F7CFF]"
                    style={{ width: `${[100, 42, 18, 10][index]}%`, opacity: 1 - index * 0.12 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </HomeSection>
  );
};
