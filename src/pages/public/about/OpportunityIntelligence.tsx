import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Section, FadeIn, useScrollReveal } from "./shared";

const FUNNEL = [
  { label: "Raw opportunities", count: 2000, color: "#E7E7EB" },
  { label: "Relevant", count: 420, color: "#C9C1FF" },
  { label: "High priority", count: 73, color: "#8F7CFF" },
  { label: "Strong opportunities", count: 21, color: "#6F5CE7" },
];

const DIMS = ["Service fit", "Business fit", "Intent", "Activity level", "Location relevance", "Estimated opportunity value"];

export default function OpportunityIntelligence() {
  const { ref, isInView } = useScrollReveal(0.2);
  return (
    <Section className="py-20 sm:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <FadeIn>
          <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">Opportunity Intelligence</div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9] mb-4">From more leads to <span className="text-[#8F7CFF]">better leads.</span></h2>
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed mb-8">CoEmple is designed around relevance, not volume. Instead of flooding your team with contacts, it narrows thousands of raw signals into a focused set of high-priority opportunities.</p>
          <div className="space-y-2 mb-8">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B8B95] dark:text-[#71717A] mb-3">Scoring dimensions</div>
            <div className="flex flex-wrap gap-2">
              {DIMS.map((d) => (<span key={d} className="px-2.5 py-1 rounded-md bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] text-xs text-[#52525B] dark:text-[#A1A1AA]">{d}</span>))}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] text-xs text-[#8B8B95] dark:text-[#71717A]">Scores are decision-support signals and should be reviewed alongside available source evidence.</div>
        </FadeIn>
        <div ref={ref} className="space-y-3">
          {FUNNEL.map(({ label, count, color }, i) => (
            <motion.div key={label} initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.12 }}>
              <div className="flex items-center gap-4">
                <div className="h-12 rounded-lg flex items-center px-4 transition-all duration-700" style={{ width: `${Math.max(20, (count / 2000) * 100)}%`, backgroundColor: color, minWidth: "8rem" }}>
                  <span className="text-xs font-semibold mono-num" style={{ color: i < 2 ? "#52525B" : "white" }}>{count.toLocaleString("en-IN")}</span>
                </div>
                <span className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap">{label}</span>
              </div>
              {i < FUNNEL.length - 1 && (<div className="ml-4 mt-1 mb-1 flex items-center gap-1 text-[11px] text-[#8B8B95] dark:text-[#71717A]"><ArrowDown className="w-3 h-3" />filter</div>)}
            </motion.div>
          ))}
          <div className="pt-2 text-xs font-semibold text-[#8F7CFF]">Less noise. More focus.</div>
        </div>
      </div>
    </Section>
  );
}