import React from 'react';
import { Shield, Eye, Scale, UserCheck, Search, Globe, Building2, MessageSquare, ArrowDownRight, Database } from 'lucide-react';
import { Section, FadeIn } from './shared';

const TRUST_TILES = [
  {
    icon: Eye,
    title: 'EVIDENCE-FIRST',
    desc: 'Show the information supporting an insight where available. Every match score links directly to verifiable data points, not hallucinated assumptions.',
  },
  {
    icon: Scale,
    title: 'EXPLICIT CONFIDENCE',
    desc: 'Use confidence indicators instead of pretending certainty. CoEmple clearly marks confidence ratings (e.g. 94%) so teams know when to verify.',
  },
  {
    icon: UserCheck,
    title: 'HUMAN CONTROL',
    desc: 'Important commercial decisions remain reviewable. Final quotes, client handoffs, and hiring agreements always require a human click.',
  },
  {
    icon: Shield,
    title: 'AUDITABILITY',
    desc: 'Important workflow activity remains traceable. Revisit what signals triggered a score, who took over a chat, and why a proposal was approved.',
  },
];

const DATA_SOURCES = [
  {
    icon: Search,
    name: 'SEARCH SIGNALS',
    desc: 'Targeted queries structured around active intent for specific digital & B2B services.',
  },
  {
    icon: Globe,
    name: 'WEB SIGNALS',
    desc: 'Fresh online activity, storefront status, catalog additions, and hiring announcements.',
  },
  {
    icon: Building2,
    name: 'PUBLIC BUSINESS INFO',
    desc: 'Official company registries, registered categories, geographic footprints, and verified sectors.',
  },
  {
    icon: MessageSquare,
    name: 'CUSTOMER-PROVIDED DATA',
    desc: 'Declared budgets, requested delivery windows, and tech stacks provided during dialogue.',
  },
  {
    icon: ArrowDownRight,
    name: 'INBOUND ENQUIRIES',
    desc: 'Prospects filling demo requests, lead forms, and referral recommendations.',
  },
  {
    icon: Database,
    name: 'CONNECTED SYSTEMS',
    desc: 'Permissions-based CRM syncs, existing contact repositories, and opt-in partner lists.',
  },
];

export const TrustAndSources: React.FC = () => {
  return (
    <>
      {/* 1. TRUST SECTION */}
      <Section dark className="py-20 sm:py-28">
        <FadeIn className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#6F5CE7] mb-3">
            Governance & Rigor
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F7F7F9]">
            Useful intelligence should also be{' '}
            <span className="text-[#8F7CFF]">understandable.</span>
          </h2>
          <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
            Enterprise rigor means no opaque black-boxes. We prioritize explainability, strict data hygiene, and complete visibility over magical claims.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_TILES.map((tile, idx) => {
            const Icon = tile.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-[#27272F] bg-[#141417] hover:border-[rgba(143,124,255,0.4)] transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-[rgba(143,124,255,0.12)] flex items-center justify-center text-[#8F7CFF] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#F7F7F9] mb-2">
                  {tile.title}
                </h3>
                <p className="text-xs text-[#71717A] leading-relaxed">
                  {tile.desc}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 2. DATA SOURCES */}
      <Section className="py-20 sm:py-28 bg-[#F7F7F9] dark:bg-[#0B0B0D]">
        <FadeIn className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">
            Opportunity Discovery
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
            Opportunity signals come from{' '}
            <span className="text-[#8F7CFF]">many places.</span>
          </h2>
          <p className="mt-4 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
            CoEmple combines permitted data sources and business-defined criteria to identify and prioritize opportunities — respecting privacy, terms of service, and authorized API boundaries.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DATA_SOURCES.map((src, idx) => {
            const Icon = src.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] shadow-sm hover:border-[#8F7CFF] dark:hover:border-[rgba(143,124,255,0.4)] transition-all duration-200"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.12)] flex items-center justify-center text-[#8F7CFF]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B0B0D] dark:text-[#F7F7F9]">
                    {src.name}
                  </h3>
                </div>
                <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                  {src.desc}
                </p>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
};
