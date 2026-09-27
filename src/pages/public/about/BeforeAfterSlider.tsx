import React, { useState, useRef, useCallback } from 'react';
import { Section, FadeIn } from './shared';

const BEFORE_STEPS = [
  'Search manually across directories and tabs',
  'Maintain clunky spreadsheets for prospect lists',
  'Copy-paste company names and contact info',
  'Draft similar outreach messages from scratch',
  'Wait days for replies without clear tracking',
  'Follow up manually when you remember',
  'Re-read long conversations to find requirements',
  'Format custom proposals in Word or Docs',
  'Update spreadsheets again after closing',
  'Manually audit employee activity and tasks',
];

const AFTER_STEPS = [
  'Discover pre-ranked, intent-scored opportunities',
  'Consolidated workspace with automated research',
  'Automated context and signal ingestion',
  'Personalized outreach based on business signals',
  'Contextual multi-channel conversational AI',
  'Automated qualification and intent detection',
  'Instant synthesis into structured requirement briefs',
  'Automated, milestone-backed branded proposals',
  'Real-time deal analytics and revenue tracking',
  'Continuous workforce visibility and smart rebalancing',
];

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  return (
    <Section className="py-20 sm:py-28">
      <FadeIn className="text-center max-w-3xl mx-auto mb-14">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">
          Evolution of the Growth Loop
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
          The Operational Shift: Traditional vs.{' '}
          <span className="text-[#8F7CFF]">CoEmple.</span>
        </h2>
        <p className="mt-4 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
          Slide horizontally to compare legacy scattered sales routines with CoEmple&apos;s unified intelligence workflow.
        </p>
      </FadeIn>

      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative mx-auto max-w-5xl h-[560px] sm:h-[480px] rounded-2xl border border-[#E7E7EB] dark:border-[#27272F] shadow-2xl overflow-hidden select-none cursor-ew-resize bg-[#0B0B0D]"
      >
        {/* RIGHT LAYER: WITH COEMPLE (Full background) */}
        <div className="absolute inset-0 bg-[#0B0B0D] p-6 sm:p-10 flex flex-col justify-between">
          <div className="flex justify-end">
            <span className="px-3 py-1 rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] text-[#6F5CE7] dark:text-[#C9C1FF] text-xs font-bold uppercase tracking-wider">
              With CoEmple Intelligence
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto max-w-xl ml-auto">
            {AFTER_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-[#141417] border border-[#27272F] text-xs text-[#F7F7F9]"
              >
                <span className="w-4 h-4 rounded-full bg-[#8F7CFF] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                  ✓
                </span>
                <span className="leading-snug">{step}</span>
              </div>
            ))}
          </div>

          <div className="text-right text-xs text-[#71717A]">
            Autonomous leverage, zero context switching.
          </div>
        </div>

        {/* LEFT LAYER: BEFORE COEMPLE (Clipped) */}
        <div
          style={{ width: `${sliderPosition}%` }}
          className="absolute inset-y-0 left-0 bg-[#FFFFFF] dark:bg-[#141417] border-r border-[#8F7CFF] p-6 sm:p-10 flex flex-col justify-between overflow-hidden"
        >
          <div className="flex justify-start">
            <span className="px-3 py-1 rounded-full bg-[#FEF2F2] text-[#D94B5B] dark:bg-[rgba(217,75,91,0.15)] dark:text-[#F87171] text-xs font-bold uppercase tracking-wider">
              Before CoEmple (Manual Grind)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto max-w-xl">
            {BEFORE_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] text-xs text-[#52525B] dark:text-[#A1A1AA]"
              >
                <span className="w-4 h-4 rounded-full bg-[#D94B5B]/20 text-[#D94B5B] flex items-center justify-center text-[10px] font-bold shrink-0">
                  ✕
                </span>
                <span className="leading-snug">{step}</span>
              </div>
            ))}
          </div>

          <div className="text-left text-xs text-[#8B8B95]">
            Fragmented tools, manual copy-pasting, lost revenue.
          </div>
        </div>

        {/* DIVIDER HANDLE */}
        <div
          style={{ left: `${sliderPosition}%` }}
          className="absolute top-0 bottom-0 w-1 bg-[#8F7CFF] -ml-0.5 z-20 flex items-center justify-center pointer-events-none"
        >
          <div className="w-9 h-9 rounded-full bg-[#8F7CFF] text-white shadow-xl flex items-center justify-center text-xs font-bold border-2 border-white dark:border-[#0B0B0D]">
            ↔
          </div>
        </div>
      </div>
    </Section>
  );
};
