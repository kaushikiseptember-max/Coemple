import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, UserCheck, CheckCircle2 } from 'lucide-react';
import { Section, FadeIn } from './shared';

const AI_LIST = [
  'Scale across thousands of sources',
  'Consistency in qualification rules',
  'Repetitive high-volume analysis',
  'Structured entity & parameter extraction',
  'Broad commercial pattern detection',
  'Routine early-stage communication',
];

const HUMAN_LIST = [
  'Empathy, tone & emotional resonance',
  'Critical nuance & contextual judgment',
  'Commercial negotiation & creative trade-offs',
  'Long-term client & partner relationships',
  'High-level business & product strategy',
  'Final hiring & binding corporate decisions',
];

export const HumanAISplit: React.FC = () => {
  return (
    <Section className="py-20 sm:py-28">
      <FadeIn className="text-center max-w-3xl mx-auto mb-16">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">
          Our Working Philosophy
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
          Automation where repetition exists.{' '}
          <span className="text-[#8F7CFF]">Human judgment where it matters.</span>
        </h2>
        <p className="mt-4 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
          We reject the idea of replacing humans with black-box AI. CoEmple exists to give human teams maximum leverage by removing mechanical friction.
        </p>
      </FadeIn>

      <div className="relative max-w-5xl mx-auto">
        {/* Subtle SVG connector lines between panels */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
          <svg className="w-full h-full" viewBox="0 0 1000 400" fill="none">
            <path
              d="M 320 200 C 420 200, 430 200, 500 200"
              stroke="#8F7CFF"
              strokeWidth="2"
              strokeDasharray="4 4"
              opacity="0.4"
            />
            <path
              d="M 680 200 C 580 200, 570 200, 500 200"
              stroke="#8F7CFF"
              strokeWidth="2"
              strokeDasharray="4 4"
              opacity="0.4"
            />
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
          {/* LEFT: AI Excels At */}
          <div className="lg:col-span-5 rounded-2xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.12)] flex items-center justify-center text-[#8F7CFF]">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F7CFF]">
                  Synthetic Muscle
                </span>
                <h3 className="text-base font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  AI Excels At
                </h3>
              </div>
            </div>

            <ul className="space-y-3">
              {AI_LIST.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  <CheckCircle2 className="w-4 h-4 text-[#8F7CFF] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CENTER: CoEmple Bridge Node */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center my-4 lg:my-0">
            <div className="w-20 h-20 rounded-2xl bg-[#0B0B0D] dark:bg-[#141417] border-2 border-[#8F7CFF] shadow-xl flex flex-col items-center justify-center text-center p-2 relative">
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#8F7CFF] animate-ping" />
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#8F7CFF]/20 text-[#8F7CFF] mb-1">
                <Cpu className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#F7F7F9]">
                CoEmple
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#8F7CFF] mt-2 text-center uppercase tracking-wider">
              Symbiosis Layer
            </span>
          </div>

          {/* RIGHT: Humans Excel At */}
          <div className="lg:col-span-5 rounded-2xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:text-[#4ADE80] flex items-center justify-center">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2D9B68]">
                  Human Mastery
                </span>
                <h3 className="text-base font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  Humans Excel At
                </h3>
              </div>
            </div>

            <ul className="space-y-3">
              {HUMAN_LIST.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  <CheckCircle2 className="w-4 h-4 text-[#2D9B68] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};
