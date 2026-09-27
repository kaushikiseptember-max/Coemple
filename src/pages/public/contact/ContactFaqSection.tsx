import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What can I contact CoEmple about?',
    answer:
      'You can reach out for platform sales consultations, customized workflow demos, technical support for active workspaces, API partnerships, enterprise security reviews, and strategic collaborations.',
  },
  {
    question: 'Can I request a product demo?',
    answer:
      'Yes. Simply select "Product Demo" in the contact form or from the communication options above. We will review your company profile and prepare a focused walkthrough showing how the opportunity engine, proposal studio, and workforce intelligence tools apply to your workflow.',
  },
  {
    question: 'How do I get support?',
    answer:
      'Existing workspace users can reach our support team by selecting "Technical Support" in the contact form or sending your workspace ID and issue details directly to support@coemple.com. Our technical team evaluates logs and assists with account or integration questions.',
  },
  {
    question: 'Can I discuss an enterprise requirement?',
    answer:
      'Yes. For businesses with multi-department teams, dedicated opportunity throughput quotas, custom ERP/CRM routing requirements, or specific data retention and NDA governance, our growth and architecture team can design a tailored agreement.',
  },
  {
    question: 'Can I explore a partnership?',
    answer:
      'We actively collaborate with technology platforms, CRM integrators, digital agency networks, and data providers. Select "Partnership" in the contact form to share details about your platform or integration concept.',
  },
  {
    question: 'Can I suggest a product feature?',
    answer:
      'We welcome workflow suggestions from practitioners. You can submit feature feedback under "General Question" or directly via our in-app feedback modal if you have an active workspace.',
  },
];

export const ContactFaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="py-16 sm:py-24 border-b border-[#E7E7EB] dark:border-[#27272F]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-left space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#8F7CFF]">
            <HelpCircle className="h-3.5 w-3.5" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF]">
            Common questions about contacting us.
          </h2>
          <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA]">
            Quick answers to help you navigate our communication process and platform inquiries.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden bg-[#FFFFFF] dark:bg-[#141417] ${
                  isOpen
                    ? 'border-[#8F7CFF]/50 shadow-sm'
                    : 'border-[#E7E7EB] dark:border-[#27272F] hover:border-[#8F7CFF]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-semibold text-[#0B0B0D] dark:text-[#FFFFFF] pr-4">
                    {item.question}
                  </span>
                  <div
                    className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#8F7CFF] text-white rotate-180'
                        : 'bg-[#F7F7F9] dark:bg-[#1A1A1F] text-[#8B8B95]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed border-t border-[#E7E7EB]/50 dark:border-[#27272F]/50 pt-4 text-left">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
