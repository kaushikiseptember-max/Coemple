import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section, FadeIn, useScrollReveal } from './shared';
import { Button } from '../../../components/ui/Button';

const PHILOSOPHIES = [
  {
    num: '01',
    title: 'INTELLIGENCE SHOULD BE USEFUL',
    lead: 'AI should produce actionable outcomes, not just text.',
    body: 'Text summaries and generic chatbots that cannot trigger proposals, assign leads, or quantify pipelines are superficial. CoEmple is engineered around deterministic business outcomes and structured revenue pipelines.',
  },
  {
    num: '02',
    title: 'AUTOMATION SHOULD BE CONTROLLED',
    lead: 'Businesses should understand what automation is doing and where human intervention is needed.',
    body: 'Autonomous systems must have transparent guardrails. We give operators clear visibility into AI states, automated confidence scores, and instant human takeover capability at any stage of communication.',
  },
  {
    num: '03',
    title: 'GROWTH SHOULD BE MEASURABLE',
    lead: 'Important workflows should connect activity to meaningful business outcomes.',
    body: 'Activity without attributable revenue is noise. CoEmple closes the loop between first discovery signal, AI dialogue, employee involvement, and closed deal value in rupees.',
  },
];

const ROADMAP_MODULES = [
  {
    title: 'Opportunity Intelligence',
    status: 'Live',
    desc: 'Permitted discovery, signal filtering, and multi-factor lead intent scoring.',
  },
  {
    title: 'Sales Intelligence',
    status: 'Live',
    desc: 'Autonomous multi-channel outreach, qualification dialogue, and proposal studio.',
  },
  {
    title: 'Customer Intelligence',
    status: 'Live',
    desc: 'Dynamic requirements capture, real-time lead briefs, and conversation memory.',
  },
  {
    title: 'Workforce Intelligence',
    status: 'Live',
    desc: 'Employee conversion velocity tracking, workload rebalancing, and rep productivity.',
  },
  {
    title: 'Recruitment Intelligence',
    status: 'Live',
    desc: 'Job scope synthesis, candidate skill overlap scoring, and explainable dossiers.',
  },
  {
    title: 'Autonomous Business Intelligence',
    status: 'Roadmap',
    desc: 'Comprehensive multi-department operations optimization and cash-flow intelligence.',
  },
];

export const VisionAndPhilosophy: React.FC = () => {
  const { ref, isInView } = useScrollReveal();

  return (
    <>
      {/* 1. PRODUCT PHILOSOPHY */}
      <Section className="py-20 sm:py-28">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">
            Core Principles
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
            Engineered for Substance,{' '}
            <span className="text-[#8F7CFF]">Not Novelty.</span>
          </h2>
          <p className="mt-4 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
            Three design commitments that shape every system, data model, and interface we build.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PHILOSOPHIES.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl font-bold text-[#8F7CFF] mono-num mb-4 block">
                  {item.num}
                </span>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B0B0D] dark:text-[#F7F7F9] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm font-semibold text-[#6F5CE7] dark:text-[#C9C1FF] mb-3">
                  {item.lead}
                </p>
                <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 2. LONG-TERM VISION */}
      <Section dark className="py-20 sm:py-28">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#6F5CE7] mb-3">
            Strategic Roadmap
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F7F7F9]">
            Today, CoEmple helps businesses grow.
            <br />
            <span className="text-[#8F7CFF]">Tomorrow, CoEmple helps businesses operate intelligently.</span>
          </h2>
          <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
            Our long-term vision is to build an intelligence layer that helps businesses discover opportunities, make better decisions and operate with more leverage.
          </p>
        </FadeIn>

        <div ref={ref} className="max-w-4xl mx-auto space-y-4">
          {ROADMAP_MODULES.map((mod, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -16 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-5 rounded-xl border border-[#27272F] bg-[#141417] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-[rgba(143,124,255,0.4)] transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-[rgba(143,124,255,0.15)] text-[#8F7CFF] font-bold text-xs flex items-center justify-center mono-num shrink-0">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#F7F7F9]">{mod.title}</h4>
                  <p className="text-xs text-[#71717A] mt-0.5">{mod.desc}</p>
                </div>
              </div>

              <div>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded ${
                    mod.status === 'Live'
                      ? 'bg-[#EBF7F0]/15 text-[#4ADE80]'
                      : 'bg-[#EEEAFE]/15 text-[#C9C1FF]'
                  }`}
                >
                  {mod.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* 3. FINAL CTA */}
      <Section className="py-20 sm:py-28">
        <div className="relative rounded-3xl bg-[#0B0B0D] text-white p-10 sm:p-16 border border-[#27272F] shadow-2xl overflow-hidden text-center">
          {/* Subtle lavender visual glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#8F7CFF]/10 rounded-full blur-[100px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(143,124,255,0.3)] bg-[rgba(143,124,255,0.1)] px-3 py-1">
              <span className="text-[11px] font-semibold text-[#C9C1FF] uppercase tracking-wider">
                Experience CoEmple
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FFFFFF]">
              Give your business more leverage.
            </h2>

            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-xl mx-auto">
              Discover better opportunities. Automate repetitive work. Give your team better information. Make growth measurable.
            </p>

            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/app/dashboard">
                <Button size="lg" variant="lavender" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Launch CoEmple
                </Button>
              </Link>
              <Link to="/features">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-[#3F3F4E] text-white hover:bg-[#22222A]"
                >
                  Explore Features
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};
