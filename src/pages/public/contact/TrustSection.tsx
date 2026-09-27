import React from 'react';
import { Target, Layers, Users } from 'lucide-react';

const PRINCIPLES = [
  {
    tag: 'RELEVANT',
    title: 'Your enquiry reaches the appropriate area.',
    description:
      'We route every request directly to people with domain expertise in your industry and workflow, eliminating generic intermediary tiers.',
    icon: Target,
  },
  {
    tag: 'CONTEXTUAL',
    title: 'The information you provide helps us understand what you need.',
    description:
      'Rather than presenting generic slide decks, our conversations focus on your actual operational friction, team capacity, and revenue milestones.',
    icon: Layers,
  },
  {
    tag: 'HUMAN',
    title: 'Important conversations stay human.',
    description:
      'While CoEmple automates intelligence workflows, your relationship with us is guided by experienced partners who take long-term accountability.',
    icon: Users,
  },
];

export const TrustSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 border-b border-[#E7E7EB] dark:border-[#27272F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-left space-y-3 mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-[#8F7CFF]">
            OUR COMMUNICATION PHILOSOPHY
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF]">
            Clear communication starts with context.
          </h2>
          <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA]">
            How we approach every inquiry, consultation, and enterprise collaboration at CoEmple.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.tag}
                className="flex flex-col justify-between p-7 rounded-2xl bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] space-y-5 shadow-sm hover:border-[#8F7CFF]/50 transition-all text-left"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#8F7CFF] uppercase">
                      {item.tag}
                    </span>
                    <div className="h-8 w-8 rounded-lg bg-[#EEEAFE] dark:bg-[#8F7CFF]/15 text-[#6F5CE7] dark:text-[#C9C1FF] flex items-center justify-center">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#0B0B0D] dark:text-[#FFFFFF] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
