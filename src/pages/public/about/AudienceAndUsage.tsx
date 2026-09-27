import React from 'react';
import { Rocket, Store, Briefcase, Wrench, Users, Compass, CreditCard, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, FadeIn } from './shared';
import { Button } from '../../../components/ui/Button';

const AUDIENCE = [
  {
    icon: Rocket,
    title: 'STARTUPS',
    desc: 'Build an autonomous customer growth engine before locking into heavy sales salaries or complex SDR hiring.',
    span: 'md:col-span-2 lg:col-span-8',
    highlight: true,
  },
  {
    icon: Store,
    title: 'SMALL BUSINESSES',
    desc: 'Automate repetitive prospecting and client engagement without administrative bloat or external agency retainers.',
    span: 'md:col-span-1 lg:col-span-4',
  },
  {
    icon: Briefcase,
    title: 'AGENCIES',
    desc: 'Manage high-volume outbound prospecting, client qualification, and custom proposal generation under one roof.',
    span: 'md:col-span-1 lg:col-span-4',
  },
  {
    icon: Wrench,
    title: 'SERVICE BUSINESSES',
    desc: 'Turn incoming technical inquiries into precise scope briefs, immediate quotes, and fast closed agreements.',
    span: 'md:col-span-1 lg:col-span-4',
  },
  {
    icon: Users,
    title: 'GROWING TEAMS',
    desc: 'Equip sales executives and account managers with prioritized leads and continuous performance visibility.',
    span: 'md:col-span-1 lg:col-span-4',
  },
  {
    icon: Compass,
    title: 'FOUNDERS',
    desc: 'Maintain panoramic clarity over customer pipeline, employee capacity, and hiring health from a unified cockpit.',
    span: 'md:col-span-2 lg:col-span-12',
    highlight: true,
  },
];

const CREDIT_BARS = [
  { label: 'Discovery Engine', used: 82, color: '#8F7CFF' },
  { label: 'Deep Signal Research', used: 64, color: '#6F5CE7' },
  { label: 'Autonomous Conversations', used: 75, color: '#8F7CFF' },
  { label: 'Synthesis & Reports', used: 38, color: '#C9C1FF' },
];

export const AudienceAndUsage: React.FC = () => {
  return (
    <>
      {/* 1. WHO COEMPLE IS FOR */}
      <Section className="py-20 sm:py-28">
        <FadeIn className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">
            Target Audience
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
            Built for businesses{' '}
            <span className="text-[#8F7CFF]">ready to move faster.</span>
          </h2>
          <p className="mt-4 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
            Whether you are a five-person agency or a 50-person growth company, CoEmple gives you enterprise leverage without enterprise overhead.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {AUDIENCE.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`p-6 sm:p-8 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${item.span} ${
                  item.highlight
                    ? 'border-[#8F7CFF]/40 bg-gradient-to-br from-[#FFFFFF] to-[#EEEAFE]/40 dark:from-[#141417] dark:to-[rgba(143,124,255,0.08)] shadow-md'
                    : 'border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] shadow-sm'
                }`}
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.12)] flex items-center justify-center text-[#8F7CFF] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B0B0D] dark:text-[#F7F7F9] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 2. CREDIT / USAGE MODEL */}
      <Section dark className="py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#6F5CE7]">
              Consumption Model
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F7F7F9]">
              One platform.{' '}
              <span className="text-[#8F7CFF]">Flexible usage.</span>
            </h2>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              CoEmple combines predictable subscription tiers with usage-based credits so companies can scale AI-intensive discovery, outreach, and synthesis during heavy acquisition quarters and throttle during steady states.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <Link to="/pricing">
                <Button variant="lavender" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  View Pricing & Credit Tiers
                </Button>
              </Link>
            </div>
          </div>

          {/* Right: Demo credit usage cockpit */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#27272F] bg-[#141417] p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#27272F] pb-4">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="w-4 h-4 text-[#8F7CFF]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F7F7F9]">
                    Monthly Workspace Credits
                  </span>
                </div>
                <span className="text-xs font-bold text-[#2D9B68] bg-[#EBF7F0]/10 px-2.5 py-0.5 rounded">
                  Demo Account Simulation
                </span>
              </div>

              {/* Big Stat */}
              <div>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-2xl sm:text-3xl font-bold text-[#F7F7F9] mono-num">
                    7,420 <span className="text-xs text-[#71717A] font-normal">/ 10,000 Used</span>
                  </span>
                  <span className="text-xs font-semibold text-[#8F7CFF]">74.2% Pool</span>
                </div>
                {/* Master Bar */}
                <div className="w-full h-2 bg-[#27272F] rounded-full overflow-hidden">
                  <div className="h-full bg-[#8F7CFF] rounded-full" style={{ width: '74.2%' }} />
                </div>
              </div>

              {/* Sub categories */}
              <div className="space-y-3 pt-2">
                {CREDIT_BARS.map((bar, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#A1A1AA]">{bar.label}</span>
                      <span className="font-semibold text-[#F7F7F9] mono-num">{bar.used}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#27272F] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${bar.used}%`, backgroundColor: bar.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-[#71717A] pt-2 border-t border-[#27272F]">
                *Credits roll over each billing cycle on Enterprise plans. Fictional demo values shown.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};
