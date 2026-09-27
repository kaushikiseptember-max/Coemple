import React from 'react';
import { Search, GitFork, MessageSquareCheck } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'We review your enquiry.',
    description: 'Our team evaluates your business requirements, team structure, and stated goals to assess context thoroughly.',
    icon: Search,
  },
  {
    number: '02',
    title: 'We route it to the right team.',
    description: 'Rather than bouncing between departments, your enquiry is matched immediately to the relevant growth or technical specialist.',
    icon: GitFork,
  },
  {
    number: '03',
    title: 'We respond with the relevant next step.',
    description: 'You receive clear, actionable answers, whether that means a live tailored walkthrough, workspace configuration, or custom scoping.',
    icon: MessageSquareCheck,
  },
];

export const ResponseTimelineSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 border-b border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417]/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-left space-y-3 mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-[#8F7CFF]">
            RESPONSE EXPECTATION
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF]">
            What happens next?
          </h2>
          <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA]">
            We respect your time. Here is the structured process every enquiry goes through once received.
          </p>
        </div>

        {/* Timeline: Horizontal on desktop, Vertical on mobile */}
        <div className="relative">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-12 left-12 right-12 h-0.5 bg-[#E7E7EB] dark:bg-[#27272F] -z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="flex flex-col text-left p-6 sm:p-7 rounded-2xl bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] space-y-4 shadow-sm relative group hover:border-[#8F7CFF] transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEEAFE] dark:bg-[#8F7CFF]/15 text-[#6F5CE7] dark:text-[#C9C1FF] font-mono font-bold text-sm border border-[#8F7CFF]/20 group-hover:scale-105 transition-transform">
                      {step.number}
                    </div>
                    <div className="h-8 w-8 rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] flex items-center justify-center text-[#8B8B95]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-[#0B0B0D] dark:text-[#FFFFFF]">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
