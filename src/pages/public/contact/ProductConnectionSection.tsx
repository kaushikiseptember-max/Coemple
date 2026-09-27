import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkle, Layers, CreditCard, LayoutDashboard } from 'lucide-react';

const PRODUCT_CARDS = [
  {
    tag: 'EXPLORE FEATURES',
    title: 'Platform Capabilities',
    description:
      'See how CoEmple connects opportunity discovery, sales workflows, reporting and workforce intelligence.',
    cta: 'View Features',
    link: '/features',
    icon: Layers,
  },
  {
    tag: 'EXPLORE PRICING',
    title: 'Transparent Plans',
    description: 'Compare plans, usage and capabilities tailored from solopreneurs to multi-team agencies.',
    cta: 'View Pricing',
    link: '/pricing',
    icon: CreditCard,
  },
  {
    tag: 'SEE THE PRODUCT',
    title: 'Interactive Workspace',
    description: 'Explore the CoEmple workspace and understand how the platform works in real operational scenarios.',
    cta: 'Sign In',
    link: '/app',
    icon: LayoutDashboard,
  },
];

export const ProductConnectionSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 border-b border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-left space-y-3 mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-[#8F7CFF]">
            PRODUCT INTEGRATION
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF]">
            Not sure where to start?
          </h2>
          <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA]">
            You don’t have to wait for a call to explore CoEmple. Dive into features, transparent pricing tiers, or test drive the discovery engine right now.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.tag}
                className="flex flex-col justify-between p-7 rounded-2xl bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] hover:border-[#8F7CFF] transition-all duration-200 shadow-sm hover:shadow-md text-left group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-[#8F7CFF]">
                      {card.tag}
                    </span>
                    <div className="h-8 w-8 rounded-lg bg-[#EEEAFE] dark:bg-[#8F7CFF]/15 text-[#6F5CE7] dark:text-[#C9C1FF] flex items-center justify-center group-hover:bg-[#8F7CFF] group-hover:text-white transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#0B0B0D] dark:text-[#FFFFFF]">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#E7E7EB] dark:border-[#27272F]">
                  <Link
                    to={card.link}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] group-hover:text-[#8F7CFF] transition-colors"
                  >
                    <span>{card.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
