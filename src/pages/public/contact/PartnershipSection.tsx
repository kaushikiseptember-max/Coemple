import React from 'react';
import { ArrowRight, Briefcase, Cpu, Database, TrendingUp } from 'lucide-react';
import { EnquiryType } from '../../../types/contact';

interface PartnershipSectionProps {
  onSelectPartnership: (type: EnquiryType) => void;
  onScrollToForm: () => void;
}

const PARTNER_NODES = [
  { id: 'business', label: 'Business', desc: 'Agency networks & solution providers', icon: Briefcase },
  { id: 'tech', label: 'Technology', desc: 'CRMs, messaging & communication APIs', icon: Cpu },
  { id: 'data', label: 'Data', desc: 'Market intelligence & enrichment feeds', icon: Database },
  { id: 'growth', label: 'Growth', desc: 'Co-marketing & strategic alliances', icon: TrendingUp },
];

export const PartnershipSection: React.FC<PartnershipSectionProps> = ({
  onSelectPartnership,
  onScrollToForm,
}) => {
  const handleClick = () => {
    onSelectPartnership('partnership');
    onScrollToForm();
  };

  return (
    <section className="py-16 sm:py-24 border-b border-[#E7E7EB] dark:border-[#27272F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Interconnected Nodes */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] shadow-sm relative">
              <div className="text-xs font-bold uppercase tracking-wider text-[#8F7CFF] mb-6 text-left">
                Ecosystem Interconnections
              </div>

              {/* Connected 2x2 Grid with connecting line overlay */}
              <div className="relative grid grid-cols-2 gap-4">
                {PARTNER_NODES.map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.id}
                      className="p-4 rounded-xl bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] space-y-2 text-left relative z-10 hover:border-[#8F7CFF]/60 transition-colors"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEEAFE] dark:bg-[#8F7CFF]/15 text-[#6F5CE7] dark:text-[#C9C1FF]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="font-bold text-xs text-[#0B0B0D] dark:text-[#FFFFFF]">
                        {node.label}
                      </div>
                      <div className="text-[11px] text-[#8B8B95] leading-tight">
                        {node.desc}
                      </div>
                    </div>
                  );
                })}

                {/* Central connection badge */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 h-8 px-2.5 rounded-full bg-[#0B0B0D] dark:bg-[#FFFFFF] text-white dark:text-[#0B0B0D] text-[10px] font-bold flex items-center justify-center shadow-md border border-[#8F7CFF]">
                  COEMPLE API
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E7E7EB] dark:border-[#27272F] text-[11px] text-[#8B8B95] text-left">
                Open to technology integrations, agency resellers, and industry co-development.
              </div>
            </div>
          </div>

          {/* Right Column: Copy & CTA */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#EEEAFE] dark:bg-[#8F7CFF]/15 text-[#6F5CE7] dark:text-[#C9C1FF] border border-[#8F7CFF]/25">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8F7CFF]" />
              ECOSYSTEM COLLABORATION
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF] leading-tight">
              Build with CoEmple.
            </h2>

            <p className="text-base sm:text-lg text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              We are open to exploring technology integrations, ecosystem partnerships and strategic opportunities that help businesses work better.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <div className="h-1.5 w-1.5 rounded-full bg-[#8F7CFF]" />
                <span>Integration with workflow automation systems and CRM databases</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <div className="h-1.5 w-1.5 rounded-full bg-[#8F7CFF]" />
                <span>Agency co-delivery programs for digital growth firms</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <div className="h-1.5 w-1.5 rounded-full bg-[#8F7CFF]" />
                <span>Ecosystem data feeds and joint capability enhancements</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs font-semibold text-white bg-[#0B0B0D] dark:bg-[#8F7CFF] hover:bg-[#141417] dark:hover:bg-[#6F5CE7] transition-all shadow-sm cursor-pointer group"
              >
                <span>Start a Partnership Conversation</span>
                <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
