import React from 'react';
import { motion } from 'framer-motion';
import { Search, Zap, Target, Layers, Users, UserCheck } from 'lucide-react';
import { Section, FadeIn, useScrollReveal, staggerContainer, staggerItem } from './shared';

const BENEFITS = [
  {
    icon: Search,
    title: 'LESS MANUAL RESEARCH',
    desc: 'Spend less time searching across disconnected sources. CoEmple aggregates verified business indicators and market signals into ranked opportunities.',
  },
  {
    icon: Zap,
    title: 'FASTER RESPONSE',
    desc: 'Handle routine early conversations instantly. Never let high-intent inbound leads go cold while your team is tied up in meetings.',
  },
  {
    icon: Target,
    title: 'BETTER PRIORITIZATION',
    desc: 'Focus human bandwidth on higher-value opportunities. Clear intent scoring signals which prospects are ready for custom proposals today.',
  },
  {
    icon: Layers,
    title: 'FEWER INFORMATION GAPS',
    desc: 'Keep customer context together. Requirements, timelines, budgets, and conversation history stay centralized without spreadsheet sprawl.',
  },
  {
    icon: Users,
    title: 'SMARTER TEAM MANAGEMENT',
    desc: 'Understand workload and individual conversion velocity. Rebalance leads across reps dynamically to prevent burnout and maximize revenue.',
  },
  {
    icon: UserCheck,
    title: 'FASTER HIRING',
    desc: 'Reduce screening noise and focus attention on better matches. Transparent skill evidence ensures you interview only top-tier candidates.',
  },
];

export const BusinessBenefits: React.FC = () => {
  const { ref, isInView } = useScrollReveal();

  return (
    <Section className="py-20 sm:py-28 bg-[#F7F7F9] dark:bg-[#0B0B0D]">
      <FadeIn className="text-center max-w-3xl mx-auto mb-14">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">
          Tangible ROI
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
          What changes when your business{' '}
          <span className="text-[#8F7CFF]">uses CoEmple?</span>
        </h2>
        <p className="mt-4 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
          Measurable leverage across every step of your commercial and organizational pipeline.
        </p>
      </FadeIn>

      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? 'show' : 'hidden'}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {BENEFITS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={idx}
              variants={staggerItem}
              className="p-7 rounded-2xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] shadow-sm hover:border-[#8F7CFF] dark:hover:border-[rgba(143,124,255,0.4)] hover:shadow-lg transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.12)] flex items-center justify-center mb-5 text-[#8F7CFF]">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold tracking-wider uppercase text-[#0B0B0D] dark:text-[#F7F7F9] mb-2.5">
                {item.title}
              </h3>
              <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
};
