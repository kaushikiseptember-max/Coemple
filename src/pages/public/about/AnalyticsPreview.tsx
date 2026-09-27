import React from "react";
import { Section, FadeIn, AnimatedNumber } from "./shared";

const METRICS = [
  { label: "Leads discovered", value: 2481 },
  { label: "Replies", value: 486 },
  { label: "Qualified", value: 221 },
  { label: "Proposals sent", value: 137 },
  { label: "Conversions", value: 42 },
];

const INSIGHTS = [
  "E-commerce opportunities are converting above account average.",
  "18 high-intent leads need attention this week.",
  "Proposal activity has increased significantly this month.",
];

export default function AnalyticsPreview() {
  return (
    <Section dark className="py-20 sm:py-28">
      <FadeIn className="mb-12">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#6F5CE7] mb-3">Analytics</div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F7F7F9]">Turn activity into decisions.</h2>
          <p className="text-xs text-[#71717A] max-w-xs">Demo intelligence — fictional data for illustration only.</p>
        </div>
      </FadeIn>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
        {METRICS.map(({ label, value }) => (
          <FadeIn key={label}>
            <div className="p-4 rounded-xl border border-[#27272F] bg-[#141417]">
              <div className="text-2xl font-bold text-[#F7F7F9] mono-num"><AnimatedNumber target={value} /></div>
              <div className="text-[11px] text-[#71717A] mt-1">{label}</div>
            </div>
          </FadeIn>
        ))}
      </div>
      <FadeIn className="mb-8">
        <div className="p-5 rounded-xl border border-[rgba(143,124,255,0.25)] bg-[rgba(143,124,255,0.06)]">
          <div className="text-xs text-[#C9C1FF] mb-1">Total revenue tracked</div>
          <div className="text-3xl font-bold text-[#8F7CFF] mono-num">{"₹18.4L"}</div>
          <div className="text-[11px] text-[#71717A] mt-1">Demo data — fictional illustration</div>
        </div>
      </FadeIn>
      <FadeIn>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A] mb-3">AI-generated insights (demo)</div>
        <div className="space-y-2">
          {INSIGHTS.map((insight, i) => (
            <div key={i} className="flex items-start gap-3 p-3.5 rounded-lg bg-[#141417] border border-[#27272F]">
              <span className="text-xs text-[#A1A1AA]">{insight}</span>
            </div>
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}