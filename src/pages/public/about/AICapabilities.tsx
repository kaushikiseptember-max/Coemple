import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Target, MessageSquare, FileText } from "lucide-react";
import { cn } from "../../../lib/utils";
import { Section, FadeIn, useScrollReveal, staggerContainer, staggerItem } from "./shared";

const CAPS = [
  { icon: Search, title: "DISCOVER", short: "Find relevant opportunities.", detail: "CoEmple processes defined business criteria to identify companies and contacts that match your target profile across permitted sources." },
  { icon: Filter, title: "RESEARCH", short: "Understand available business signals.", detail: "For each opportunity, CoEmple aggregates available public information to build a research-ready profile without manual browsing." },
  { icon: Filter, title: "FILTER", short: "Reduce irrelevant opportunities.", detail: "Structured rules and pattern analysis surface the opportunities most likely to match your service, reducing time spent on poor-fit leads." },
  { icon: Target, title: "QUALIFY", short: "Estimate fit and intent.", detail: "AI evaluates service relevance, business activity and available intent signals to produce a structured qualification summary." },
  { icon: MessageSquare, title: "COMMUNICATE", short: "Handle routine early conversations.", detail: "AI manages the initial stages of outreach \u2014 gathering requirements, budget and timelines \u2014 before a human takes over." },
  { icon: FileText, title: "SUMMARIZE", short: "Turn conversations into structured information.", detail: "Every conversation is automatically structured into a report covering requirements, budget, timeline, location, contact and intent." },
];

export default function AICapabilities() {
  const [active, setActive] = useState<number | null>(null);
  const { ref, isInView } = useScrollReveal();
  return (
    <Section className="py-20 sm:py-28 bg-[#F7F7F9] dark:bg-[#0B0B0D]">
      <FadeIn className="text-center max-w-2xl mx-auto mb-14">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">AI Capabilities</div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
          AI does the heavy lifting.<br /><span className="text-[#8F7CFF]">People make the important calls.</span>
        </h2>
      </FadeIn>
      <motion.div ref={ref} variants={staggerContainer} initial="hidden" animate={isInView ? "show" : "hidden"} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CAPS.map(({ icon: Icon, title, short, detail }, i) => (
          <motion.button key={title + i} type="button" variants={staggerItem} onClick={() => setActive(active === i ? null : i)}
            className={cn("text-left p-5 rounded-xl border transition-all duration-200",
              active === i ? "border-[#8F7CFF] bg-[#FFFFFF] dark:bg-[#141417] shadow-lg" : "border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] hover:border-[#C9C1FF] dark:hover:border-[rgba(143,124,255,0.35)] hover:shadow-sm")}>
            <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center mb-4 transition-colors duration-200", active === i ? "bg-[#8F7CFF]" : "bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.1)]")}>
              <Icon className={cn("w-4 h-4", active === i ? "text-white" : "text-[#6F5CE7] dark:text-[#C9C1FF]")} />
            </div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#8F7CFF] mb-1">{title}</div>
            <p className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] mb-2">{short}</p>
            <AnimatePresence>
              {active === i && (
                <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }}
                  className="text-xs text-[#71717A] dark:text-[#A1A1AA] leading-relaxed overflow-hidden">{detail}</motion.p>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </motion.div>
    </Section>
  );
}