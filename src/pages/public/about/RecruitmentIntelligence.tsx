import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, MapPin, Briefcase, DollarSign, CheckCircle2, ChevronRight } from 'lucide-react';
import { Section, FadeIn } from './shared';
import { ScoreBadge } from '../../../components/common/ScoreBadge';
import { Button } from '../../../components/ui/Button';

const WORKFLOW_STEPS = [
  'Hiring requirement structure',
  'Core stack & competency parsing',
  'Experience & compensation matching',
  'Contextual candidate scoring',
  'Explainable AI evidence dossier',
  'Candidate shortlisting',
  'Final human interview & hiring call',
];

export const RecruitmentIntelligence: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Section dark className="py-20 sm:py-28">
      <FadeIn className="text-center max-w-3xl mx-auto mb-14">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#6F5CE7] mb-3">
          Talent & Hiring
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F7F7F9]">
          When you need people,{' '}
          <span className="text-[#8F7CFF]">find signal before the noise.</span>
        </h2>
        <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
          CoEmple structures hiring requirements and surfaces genuine candidate-market alignment with transparent reasoning — keeping decisions firmly with leadership.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Workflow pipeline */}
        <div className="lg:col-span-6 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-4">
            Structured Hiring Evaluation Flow
          </div>

          <div className="space-y-2">
            {WORKFLOW_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-lg border border-[#27272F] bg-[#141417] text-xs"
              >
                <div className="w-5 h-5 rounded-full bg-[rgba(143,124,255,0.15)] border border-[#6F5CE7] flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold text-[#C9C1FF]">{idx + 1}</span>
                </div>
                <span className="text-[#F7F7F9] font-medium">{step}</span>
                {idx === WORKFLOW_STEPS.length - 1 ? (
                  <span className="ml-auto text-[10px] font-bold uppercase tracking-wider text-[#2D9B68] bg-[#EBF7F0]/10 px-2 py-0.5 rounded">
                    Human Decision
                  </span>
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-[#52525B] ml-auto" />
                )}
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl border border-[rgba(143,124,255,0.25)] bg-[rgba(143,124,255,0.06)] text-xs text-[#C9C1FF]">
            <span>
              <strong>Crucial Rule:</strong> CoEmple assists with discovery, ranking, and synthesis. Final hiring decisions and compensation negotiations remain 100% human-governed.
            </span>
          </div>
        </div>

        {/* Right: Candidate Intelligence Card */}
        <div className="lg:col-span-6">
          <div className="rounded-xl border border-[#27272F] bg-[#141417] shadow-xl overflow-hidden">
            <div className="p-6 border-b border-[#27272F] flex items-start justify-between flex-wrap gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F7CFF]">
                  Verified Candidate Profile
                </span>
                <h3 className="text-lg font-bold text-[#F7F7F9]">Aman Sharma</h3>
                <p className="text-xs text-[#71717A] mt-0.5">Senior Backend Engineer Candidate</p>
              </div>
              <ScoreBadge score={94} label="Match Score" size="lg" showIcon />
            </div>

            <div className="p-6 space-y-5">
              {/* Core Skill Matrix */}
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A] mb-2.5">
                  Core Skill Competency
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { skill: 'Python', level: 'Strong' },
                    { skill: 'Django', level: 'Strong' },
                    { skill: 'AWS Cloud', level: 'Strong' },
                    { skill: 'PostgreSQL', level: 'Strong' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-lg bg-[#1A1A1F] border border-[#27272F] flex items-center justify-between"
                    >
                      <span className="text-xs text-[#F7F7F9] font-medium">{item.skill}</span>
                      <span className="text-[11px] font-bold text-[#2D9B68] bg-[#EBF7F0]/10 px-1.5 py-0.5 rounded">
                        {item.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Parameters */}
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[#1A1A1F] border border-[#27272F]">
                  <span className="text-[10px] text-[#71717A] uppercase flex items-center gap-1">
                    <Briefcase className="w-3 h-3 text-[#8F7CFF]" /> Experience
                  </span>
                  <p className="font-semibold text-[#F7F7F9] mt-1">2.8 Years</p>
                </div>
                <div className="p-3 rounded-lg bg-[#1A1A1F] border border-[#27272F]">
                  <span className="text-[10px] text-[#71717A] uppercase flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#8F7CFF]" /> Location
                  </span>
                  <p className="font-semibold text-[#F7F7F9] mt-1">Bangalore</p>
                </div>
                <div className="p-3 rounded-lg bg-[#1A1A1F] border border-[#27272F]">
                  <span className="text-[10px] text-[#71717A] uppercase flex items-center gap-1">
                    <DollarSign className="w-3 h-3 text-[#8F7CFF]" /> Salary Fit
                  </span>
                  <p className="font-semibold text-[#2D9B68] mt-1">Yes (In Band)</p>
                </div>
              </div>

              {/* AI Explanation Box */}
              <div className="p-3.5 rounded-lg bg-[#EEEAFE]/10 border border-[#6F5CE7]/30 text-xs">
                <div className="text-[#C9C1FF] font-semibold mb-1">
                  AI Synthesis & Fit Reasoning
                </div>
                <p className="text-[#A1A1AA] leading-relaxed">
                  &quot;Strong overlap with the required backend stack and experience range. Built production APIs on AWS ECS with PostgreSQL optimization in previous venture.&quot;
                </p>
              </div>

              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="pt-2 border-t border-[#27272F] text-xs space-y-2 text-[#71717A]"
                >
                  <p>• Notice Period: 15 Days</p>
                  <p>• Education: B.Tech Computer Science, Tier 1</p>
                  <p>• Verified Work Evidence: GitHub open source contribution index active</p>
                </motion.div>
              )}

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="w-full text-xs text-[#F7F7F9] border-[#27272F]"
                >
                  {isExpanded ? 'Hide Dossier Details' : 'View Full Candidate Dossier'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
