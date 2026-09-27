import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../../lib/utils";
import { Section, FadeIn, useScrollReveal } from "./shared";

const STAGES = [
  { stage: "Potential Opportunity", desc: "A business or contact that might need your service." },
  { stage: "AI Research", desc: "CoEmple gathers available business signals and context." },
  { stage: "Fit + Intent Analysis", desc: "Service relevance, activity signals and category match are evaluated." },
  { stage: "Prioritized Lead", desc: "Opportunities are scored and ranked for your team to review." },
  { stage: "Personalized Outreach", desc: "AI initiates context-aware conversations without generic templates." },
  { stage: "Conversation", desc: "Requirements, budget and timeline are captured through natural dialogue." },
  { stage: "Requirement Capture", desc: "Structured information is extracted from the conversation automatically." },
  { stage: "Qualification", desc: "Intent and fit signals are evaluated to identify high-priority opportunities." },
  { stage: "Human Handoff", desc: "High-intent conversations are passed to a human with full context." },
  { stage: "Proposal", desc: "A structured proposal is generated and reviewed by the team." },
  { stage: "Conversion", desc: "The opportunity is closed and the outcome is recorded." },
  { stage: "Revenue Intelligence", desc: "Activity connects to outcomes so your team can improve over time." },
];

export default function OpportunityPipeline() {
  const [active, setActive] = useState(0);
  const { ref, isInView } = useScrollReveal(0.1);

  useEffect(() => {
    if (!isInView) return;
    const t = setInterval(() => setActive((p) => (p + 1) % STAGES.length), 1800);
    return () => clearInterval(t);
  }, [isInView]);

  return (
    <Section dark className="py-20 sm:py-28" id="how-it-works">
      <FadeIn className="text-center max-w-2xl mx-auto mb-14">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#6F5CE7] mb-3">The CoEmple Answer</div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F7F7F9]">
          CoEmple connects the work between{" "}<span className="text-[#8F7CFF]">opportunity and outcome.</span>
        </h2>
        <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">Every stage of the growth journey is structured, connected and visible.</p>
      </FadeIn>
      <div ref={ref} className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
        <div className="lg:w-64 shrink-0 space-y-0">
          {STAGES.map((s, i) => (
            <button key={s.stage} type="button" onClick={() => setActive(i)}
              className={cn("w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group",
                active === i ? "bg-[rgba(143,124,255,0.12)] border border-[rgba(143,124,255,0.25)]" : "border border-transparent hover:bg-[rgba(255,255,255,0.03)]")}>
              <div className={cn("w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-200", active === i ? "bg-[#8F7CFF] scale-125" : "bg-[#3F3F4E]")} />
              <span className={cn("text-xs font-medium transition-colors duration-200", active === i ? "text-[#C9C1FF]" : "text-[#71717A] group-hover:text-[#A1A1AA]")}>{s.stage}</span>
            </button>
          ))}
        </div>
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}
              className="rounded-2xl border border-[#27272F] bg-[#141417] p-8 sm:p-10">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#6F5CE7] mb-3">Stage {String(active + 1).padStart(2, "0")}</div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F7F7F9] mb-4">{STAGES[active].stage}</h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed mb-8">{STAGES[active].desc}</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1 bg-[#27272F] rounded-full overflow-hidden">
                  <motion.div className="h-full bg-[#8F7CFF] rounded-full" initial={{ width: 0 }} animate={{ width: `${((active + 1) / STAGES.length) * 100}%` }} transition={{ duration: 0.4 }} />
                </div>
                <span className="text-[11px] font-semibold text-[#71717A] mono-num">{active + 1} / {STAGES.length}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}