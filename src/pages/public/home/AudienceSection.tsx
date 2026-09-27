import React from 'react';
import { FadeIn, HomeSection } from './shared';

const AUDIENCE = [
  { title: 'STARTUPS', copy: 'Build a repeatable growth path before hiring a large outbound team.' },
  { title: 'SMALL BUSINESSES', copy: 'Keep prospecting, follow-up and customer information in one place.' },
  { title: 'AGENCIES', copy: 'Qualify inbound and outbound work without drowning the delivery team.' },
  { title: 'SERVICE BUSINESSES', copy: 'Turn inquiries into scoped requirements, then into proposals.' },
  { title: 'GROWING TEAMS', copy: 'See who is converting, who is overloaded, and where work stalls.' },
  { title: 'FOUNDERS', copy: 'Connect pipeline, people and revenue without assembling a reporting stack.' },
];

export const AudienceSection: React.FC = () => {
  return (
    <HomeSection id="audience" className="py-20 sm:py-28">
      <FadeIn className="max-w-2xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">Who CoEmple is for</p>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
          Built for teams that need leverage, not more tools.
        </h2>
      </FadeIn>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {AUDIENCE.map((item) => (
          <div key={item.title} className="rounded-2xl border border-[#27272F] bg-[#141417] p-5">
            <h3 className="text-xs font-bold tracking-widest text-[#C9C1FF]">{item.title}</h3>
            <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">{item.copy}</p>
          </div>
        ))}
      </div>
    </HomeSection>
  );
};
