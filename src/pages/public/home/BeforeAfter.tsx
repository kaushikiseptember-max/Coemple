import React, { useCallback, useRef, useState } from 'react';
import { FadeIn, HomeSection } from './shared';

const BEFORE = [
  'Manual search',
  'Spreadsheet',
  'Copy information',
  'Write message',
  'Wait',
  'Follow-up',
  'Read conversations',
  'Prepare report',
  'Update spreadsheet',
  'Check employee activity',
];

const AFTER = [
  'Discover',
  'Research',
  'Prioritize',
  'Engage',
  'Qualify',
  'Human handoff',
  'Proposal',
  'Convert',
  'Analyze',
];

export const BeforeAfter: React.FC = () => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const move = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPosition(Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100)));
  }, []);

  return (
    <HomeSection id="before-after" className="py-20 sm:py-28">
      <FadeIn className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">Before / after</p>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
          The same growth work. A connected path.
        </h2>
      </FadeIn>

      <div className="lg:hidden grid grid-cols-1 gap-4">
        <ComparisonCard title="Before" items={BEFORE} tone="before" />
        <ComparisonCard title="After" items={AFTER} tone="after" />
      </div>

      <div
        ref={containerRef}
        className="relative hidden lg:block h-[420px] rounded-2xl border border-[#27272F] overflow-hidden select-none cursor-ew-resize"
        role="slider"
        tabIndex={0}
        aria-label="Compare the manual workflow with the CoEmple workflow"
        aria-orientation="horizontal"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={Math.round(position)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') setPosition((current) => Math.max(8, current - 4));
          if (event.key === 'ArrowRight') setPosition((current) => Math.min(92, current + 4));
          if (event.key === 'Home') setPosition(8);
          if (event.key === 'End') setPosition(92);
        }}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          move(event.clientX);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) move(event.clientX);
        }}
      >
        <div className="absolute inset-0 bg-[#0B0B0D] p-8">
          <p className="text-right text-[11px] font-bold uppercase tracking-widest text-[#8F7CFF]">After</p>
          <div className="mt-6 grid grid-cols-3 gap-3 max-w-xl ml-auto">
            {AFTER.map((item) => (
              <div key={item} className="rounded-lg border border-[#27272F] bg-[#141417] px-3 py-2 text-xs text-[#F7F7F9]">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute inset-y-0 left-0 overflow-hidden bg-[#141417] p-8" style={{ width: `${position}%` }}>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#A1A1AA]">Before</p>
          <div className="mt-6 grid grid-cols-2 gap-3 max-w-md">
            {BEFORE.map((item) => (
              <div key={item} className="rounded-lg border border-[#27272F] bg-[#1A1A1F] px-3 py-2 text-xs text-[#A1A1AA]">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute top-0 bottom-0 w-px bg-[#8F7CFF]" style={{ left: `${position}%` }}>
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-8 w-8 rounded-full bg-[#8F7CFF] text-[10px] font-bold text-white flex items-center justify-center">
            ||
          </div>
        </div>
      </div>
    </HomeSection>
  );
};

function ComparisonCard({ title, items, tone }: { title: string; items: string[]; tone: 'before' | 'after' }) {
  return (
    <div className="rounded-2xl border border-[#27272F] bg-[#141417] p-5">
      <p className={`text-[11px] font-bold uppercase tracking-widest ${tone === 'after' ? 'text-[#8F7CFF]' : 'text-[#A1A1AA]'}`}>
        {title}
      </p>
      <ul className="mt-4 grid grid-cols-2 gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-lg border border-[#27272F] px-3 py-2 text-xs text-[#F7F7F9]">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
