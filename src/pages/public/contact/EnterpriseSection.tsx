import React from 'react';
import { ArrowRight, ShieldCheck, Cpu, Sliders, Users } from 'lucide-react';
import { EnquiryType } from '../../../types/contact';

interface EnterpriseSectionProps {
  onSelectEnterprise: (type: EnquiryType) => void;
  onScrollToForm: () => void;
}

export const EnterpriseSection: React.FC<EnterpriseSectionProps> = ({
  onSelectEnterprise,
  onScrollToForm,
}) => {
  const handleClick = () => {
    onSelectEnterprise('enterprise');
    onScrollToForm();
  };

  return (
    <section className="py-16 sm:py-24 border-b border-[#E7E7EB] dark:border-[#27272F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Dark container with subtle lavender details */}
        <div className="relative overflow-hidden rounded-3xl bg-[#0B0B0D] text-white border border-[#27272F] p-8 sm:p-12 lg:p-16 shadow-2xl">
          {/* Subtle lavender background glow */}
          <div className="absolute top-0 right-0 w-[450px] h-[350px] bg-[#8F7CFF]/10 blur-[130px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-10 left-10 w-[300px] h-[250px] bg-[#6F5CE7]/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#8F7CFF]/15 text-[#C9C1FF] border border-[#8F7CFF]/30">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8F7CFF]" />
                ENTERPRISE WORKFORCE & WORKFLOWS
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                Building something bigger?
              </h2>

              <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-xl">
                Have a larger team, custom workflow or complex operational requirement? Talk to the CoEmple team about a tailored setup.
              </p>

              {/* Specific discussion areas (realistic, not exaggerated) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#141417]/90 border border-[#27272F]">
                  <Sliders className="h-4 w-4 text-[#8F7CFF] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Custom Routing Workflows</div>
                    <div className="text-[11px] text-[#A1A1AA]">Tailored to multi-department sales desks</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#141417]/90 border border-[#27272F]">
                  <Users className="h-4 w-4 text-[#8F7CFF] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Large-Team Governance</div>
                    <div className="text-[11px] text-[#A1A1AA]">Role access, audit logs & credit pooling</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#141417]/90 border border-[#27272F]">
                  <Cpu className="h-4 w-4 text-[#8F7CFF] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Dedicated Throughput</div>
                    <div className="text-[11px] text-[#A1A1AA]">High-volume opportunity analysis pipelines</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#141417]/90 border border-[#27272F]">
                  <ShieldCheck className="h-4 w-4 text-[#8F7CFF] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Security & Compliance</div>
                    <div className="text-[11px] text-[#A1A1AA]">Enterprise data retention and NDA reviews</div>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleClick}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-[#0B0B0D] bg-white hover:bg-[#F7F7F9] transition-all shadow-lg hover:shadow-xl cursor-pointer group"
                >
                  <span>Discuss Enterprise</span>
                  <ArrowRight className="h-4 w-4 text-[#0B0B0D] transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Column: Architectural preview card */}
            <div className="lg:col-span-5">
              <div className="p-6 rounded-2xl bg-[#141417] border border-[#27272F] space-y-5 text-left">
                <div className="flex items-center justify-between pb-3 border-b border-[#27272F]">
                  <span className="text-xs font-bold tracking-wider uppercase text-[#C9C1FF]">
                    Tailored Setup Process
                  </span>
                  <span className="text-[11px] text-[#8B8B95]">Phase 01–03</span>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="p-3.5 rounded-lg bg-[#0B0B0D] border border-[#27272F] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">1. Discovery & Architecture Review</span>
                      <span className="text-[10px] font-mono text-[#8F7CFF]">Step 1</span>
                    </div>
                    <p className="text-[11px] text-[#A1A1AA]">
                      We map your current sales funnel, CRM structure, and team distribution.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-[#0B0B0D] border border-[#27272F] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">2. Tailored Pipeline Configuration</span>
                      <span className="text-[10px] font-mono text-[#8F7CFF]">Step 2</span>
                    </div>
                    <p className="text-[11px] text-[#A1A1AA]">
                      Custom prompt styles, criteria thresholds, and lead routing models.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-[#0B0B0D] border border-[#27272F] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">3. Supported Rollout & Onboarding</span>
                      <span className="text-[10px] font-mono text-[#8F7CFF]">Step 3</span>
                    </div>
                    <p className="text-[11px] text-[#A1A1AA]">
                      Hands-on enablement sessions for managers and operational teams.
                    </p>
                  </div>
                </div>

                <div className="pt-2 text-[11px] text-[#8B8B95] italic border-t border-[#27272F]">
                  Custom agreements include mutual NDA, enterprise invoice billing, and direct escalation channels.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
