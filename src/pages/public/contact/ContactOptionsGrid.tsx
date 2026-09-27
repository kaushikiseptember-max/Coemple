import React from 'react';
import { ArrowRight, TrendingUp, LifeBuoy, Handshake, HelpCircle } from 'lucide-react';
import { EnquiryType } from '../../../types/contact';

interface ContactOptionsGridProps {
  onSelectOption: (type: EnquiryType) => void;
}

interface OptionTile {
  category: string;
  type: EnquiryType;
  title: string;
  description: string;
  buttonText: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
}

const TILES: OptionTile[] = [
  {
    category: 'SALES & DEMO',
    type: 'sales',
    title: 'Talk to Sales',
    description: 'Have questions about plans, capabilities or how CoEmple could fit your business?',
    buttonText: 'Contact Sales',
    icon: TrendingUp,
    tag: 'Growth & Workflows',
  },
  {
    category: 'SUPPORT',
    type: 'support',
    title: 'Get Support',
    description: 'Need help with your workspace, account or an existing CoEmple workflow?',
    buttonText: 'Get Support',
    icon: LifeBuoy,
    tag: 'Account & Operations',
  },
  {
    category: 'PARTNERSHIPS',
    type: 'partnership',
    title: 'Partner with CoEmple',
    description: 'Interested in integrations, technology partnerships or strategic collaboration?',
    buttonText: 'Discuss Partnership',
    icon: Handshake,
    tag: 'Integrations & API',
  },
  {
    category: 'GENERAL ENQUIRIES',
    type: 'general',
    title: 'General Enquiry',
    description: 'Have a question that does not fit the categories above?',
    buttonText: 'Send Enquiry',
    icon: HelpCircle,
    tag: 'Direct Assistance',
  },
];

export const ContactOptionsGrid: React.FC<ContactOptionsGridProps> = ({ onSelectOption }) => {
  return (
    <section className="py-16 sm:py-20 border-b border-[#E7E7EB] dark:border-[#27272F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-left space-y-3 mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-[#8F7CFF]">
            DIRECT CHANNELS
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF]">
            How can we help?
          </h2>
          <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA]">
            Choose the path that best matches what you want to achieve. We'll direct your request immediately to the right team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <div
                key={tile.category}
                onClick={() => onSelectOption(tile.type)}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] hover:border-[#8F7CFF] dark:hover:border-[#8F7CFF] transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
              >
                <div className="space-y-4">
                  {/* Category Pill & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-[#8B8B95]">
                      {tile.category}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEEAFE] dark:bg-[#8F7CFF]/15 text-[#6F5CE7] dark:text-[#C9C1FF] group-hover:bg-[#8F7CFF] group-hover:text-white transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF] group-hover:text-[#6F5CE7] dark:group-hover:text-[#C9C1FF] transition-colors">
                    {tile.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                    {tile.description}
                  </p>
                </div>

                {/* Bottom Action */}
                <div className="pt-6 mt-6 border-t border-[#E7E7EB] dark:border-[#27272F] flex items-center justify-between text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] group-hover:text-[#8F7CFF] transition-colors">
                  <span>{tile.buttonText}</span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
