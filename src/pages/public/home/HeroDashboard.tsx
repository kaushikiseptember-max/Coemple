import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const PIPELINE = ['DISCOVERED', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'WON'] as const;
const SCORES = [82, 82, 89, 92, 92, 92, 92] as const;
const PROPOSALS = ['DRAFT', 'DRAFT', 'DRAFT', 'REVIEWED', 'SENT', 'SENT', 'SENT'] as const;

export const HeroDashboard: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setStep((current) => (current + 1) % 7);
    }, 2000);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const current = reduceMotion ? 6 : step;
  const score = SCORES[current];
  const researching = current >= 1;
  const intent = current >= 3;
  const proposal = PROPOSALS[current];
  const conversions = current >= 5 ? 42 : 41;
  const revenue = current >= 6 ? '₹18.4L' : '₹18.3L';
  const activeStage = Math.min(current, 4);

  return (
    <div className="relative mx-auto mt-12 w-full max-w-5xl">
      <div className="rounded-2xl border border-[#27272F] bg-[#141417] shadow-modal overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#27272F] px-4 sm:px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3F3F4E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3F3F4E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3F3F4E]" />
            <span className="ml-2 text-[11px] font-semibold text-[#A1A1AA]">CoEmple workspace — Nova Digital</span>
          </div>
          <span className="rounded border border-[#27272F] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#71717A]">
            DEMO DATA
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[390px]">
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#27272F] p-4 sm:p-5 flex flex-col">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-[#71717A]">Current lead</div>
            <motion.div
              initial={false}
              animate={{ opacity: current === 0 && !reduceMotion ? 0.55 : 1 }}
              className="mt-3"
            >
              <div className="text-sm font-semibold text-[#F7F7F9]">Rahul Sharma</div>
              <div className="text-xs text-[#A1A1AA]">ABC Retail · Delhi</div>
            </motion.div>

            <div className="mt-5 flex items-end justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-[#71717A]">Lead score</div>
                <div className="mt-1 text-4xl font-bold text-[#F7F7F9] mono-num tabular-nums">{score}</div>
              </div>
              <div
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide ${
                  intent ? 'bg-[rgba(143,124,255,0.16)] text-[#C9C1FF]' : 'bg-[#1A1A1F] text-[#71717A]'
                }`}
              >
                {intent ? 'HIGH INTENT' : 'REVIEWING'}
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-[#27272F] bg-[#1A1A1F] p-3 text-xs text-[#A1A1AA]">
              {researching ? <span className="text-[#C9C1FF]">AI research</span> : <span>Waiting for first signal</span>}
              <p className="mt-1 text-[#F7F7F9] leading-relaxed">
                E-commerce storefront · 30-day launch · budget ₹60,000–₹80,000
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 p-4 sm:p-5 flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Metric label="Qualified leads" value="221" />
              <Metric label="Proposals" value="137" />
              <Metric label="Conversions" value={String(conversions)} />
              <Metric label="Revenue" value={revenue} />
            </div>

            <div className="rounded-lg border border-[#27272F] bg-[#1A1A1F] p-3">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#71717A]">Pipeline</span>
                <span className="text-[10px] text-[#8F7CFF]">Proposal {proposal}</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {PIPELINE.map((stage, index) => (
                  <React.Fragment key={stage}>
                    <span
                      className={`rounded-full px-2 py-1 text-[10px] font-semibold tracking-wide ${
                        index <= activeStage
                          ? 'bg-[rgba(143,124,255,0.16)] text-[#C9C1FF]'
                          : 'bg-[#141417] text-[#71717A]'
                      }`}
                    >
                      {stage}
                    </span>
                    {index < PIPELINE.length - 1 && <span className="text-[#3F3F4E] text-[10px]">→</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="hidden sm:grid grid-cols-7 gap-1.5 flex-1 min-h-[72px]">
              {[28, 36, 32, 48, 44, 61, 58].map((height) => (
                <div key={`bar-${height}`} className="flex h-full items-end rounded bg-[#141417] px-1">
                  <div className="w-full rounded-sm bg-[#8F7CFF]/40" style={{ height: `${height}%` }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#27272F] bg-[#1A1A1F] px-3 py-2.5">
      <div className="text-[10px] uppercase tracking-widest text-[#71717A]">{label}</div>
      <div className="mt-1 text-lg font-semibold text-[#F7F7F9] mono-num">{value}</div>
    </div>
  );
}
