import React from 'react';
import { FadeIn, HomeSection } from './shared';

const STEPS = ['Hiring requirement', 'Skills', 'Experience', 'Location', 'Compensation', 'Candidate matching', 'AI explanation', 'Human shortlist'];

export const RecruitmentPreview: React.FC = () => {
  return (
    <HomeSection id="recruitment" className="py-20 sm:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">Recruitment intelligence</p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
            When you hire, find signal before the noise.
          </h2>
          <ol className="mt-8 space-y-2">
            {STEPS.map((step, index) => (
              <li key={step} className="flex items-center gap-3 text-sm text-[#A1A1AA]">
                <span className="text-[11px] font-semibold text-[#8F7CFF] mono-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-[#F7F7F9]">{step}</span>
              </li>
            ))}
          </ol>
        </FadeIn>

        <FadeIn delay={0.1} className="rounded-2xl border border-[#27272F] bg-[#141417] p-6 min-h-[320px]">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#F7F7F9]">Aman Sharma</h3>
              <p className="text-xs text-[#A1A1AA] mt-1">Backend engineer · Bengaluru</p>
            </div>
            <span className="rounded-full bg-[rgba(143,124,255,0.16)] px-2.5 py-1 text-[11px] font-semibold text-[#C9C1FF]">
              94% match
            </span>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-2 text-xs text-[#A1A1AA]">
            <li>Python — Strong</li>
            <li>Django — Strong</li>
            <li>AWS — Strong</li>
            <li>PostgreSQL — Strong</li>
          </ul>
          <div className="mt-8 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#F7F7F9]">Strong match</span>
            <span className="rounded-md border border-[#27272F] px-3 py-1.5 text-xs font-medium text-[#A1A1AA]">
              Review candidate
            </span>
          </div>
        </FadeIn>
      </div>
    </HomeSection>
  );
};
