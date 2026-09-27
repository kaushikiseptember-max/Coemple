import React from 'react';
import { FadeIn, HomeSection } from './shared';

const ACTIONS = ['Assign', 'Monitor', 'Measure', 'Improve'];

const PEOPLE = [
  {
    name: 'Priya Sharma',
    productivity: '91%',
    leads: 80,
    replies: 56,
    qualified: 14,
    conversions: 5,
    revenue: '₹2.4L',
  },
  {
    name: 'Rohan Mehta',
    productivity: '74%',
    leads: 95,
    replies: 21,
    qualified: 7,
    conversions: 1,
    revenue: '₹60K',
  },
];

export const WorkforceSection: React.FC = () => {
  return (
    <HomeSection id="workforce" className="py-20 sm:py-28">
      <FadeIn className="max-w-2xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">Workforce intelligence</p>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
          Growth creates more work. CoEmple helps organize the team behind it.
        </h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {ACTIONS.map((action) => (
            <span key={action} className="rounded-full border border-[#27272F] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#C9C1FF]">
              {action}
            </span>
          ))}
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PEOPLE.map((person) => (
          <div key={person.name} className="rounded-2xl border border-[#27272F] bg-[#141417] p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#F7F7F9]">{person.name}</h3>
              <span className="text-xs font-semibold text-[#8F7CFF]">{person.productivity} productivity</span>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-[#71717A]">Leads</dt>
                <dd className="text-[#F7F7F9] mono-num mt-0.5">{person.leads}</dd>
              </div>
              <div>
                <dt className="text-[#71717A]">Replies</dt>
                <dd className="text-[#F7F7F9] mono-num mt-0.5">{person.replies}</dd>
              </div>
              <div>
                <dt className="text-[#71717A]">Qualified</dt>
                <dd className="text-[#F7F7F9] mono-num mt-0.5">{person.qualified}</dd>
              </div>
              <div>
                <dt className="text-[#71717A]">Conversions</dt>
                <dd className="text-[#F7F7F9] mono-num mt-0.5">{person.conversions}</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm font-semibold text-[#F7F7F9]">{person.revenue} revenue</p>
            <p className="mt-1 text-[10px] uppercase tracking-wide text-[#71717A]">Fictional demo data</p>
          </div>
        ))}
      </div>
    </HomeSection>
  );
};
