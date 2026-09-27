import React from "react";
import { motion } from "framer-motion";
import { Search, Filter, MessageSquare, FileText, Users, BarChart3 } from "lucide-react";
import { Section, FadeIn, useScrollReveal, staggerContainer, staggerItem } from "./shared";

const PROBLEMS = [
  { icon: Search, title: "Finding the right customers", desc: "Hours spent manually searching across disconnected directories, social media and web listings for relevant prospects." },
  { icon: Filter, title: "Filtering noise", desc: "Sifting through irrelevant contacts, duplicate entries and low-fit leads without a systematic way to prioritize." },
  { icon: MessageSquare, title: "Repetitive communication", desc: "Writing similar introductory messages and follow-ups repeatedly, consuming time that could be spent on higher-value work." },
  { icon: FileText, title: "Scattered information", desc: "Customer requirements, budgets and timelines spread across emails, chat threads, spreadsheets and memory." },
  { icon: Users, title: "Time-consuming hiring", desc: "Screening large applicant pools without a structured way to prioritize candidates against role requirements." },
  { icon: BarChart3, title: "Lack of operational visibility", desc: "No consolidated view of what the sales team is doing, which leads are moving and where the bottlenecks are." },
];

export default function ProblemSection() {
  const { ref, isInView } = useScrollReveal();
  return (
    <Section className="py-20 sm:py-28">
      <FadeIn className="text-center max-w-2xl mx-auto mb-14">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">The Problem</div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
          Small businesses don&apos;t lack ambition.<br /><span className="text-[#8F7CFF]">They lack leverage.</span>
        </h2>
        <p className="mt-4 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
          Growing businesses invest enormous time in work that should be structured, automated or consolidated. CoEmple is built to change that.
        </p>
      </FadeIn>
      <motion.div ref={ref} variants={staggerContainer} initial="hidden" animate={isInView ? "show" : "hidden"} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {PROBLEMS.map(({ icon: Icon, title, desc }) => (
          <motion.div key={title} variants={staggerItem} className="group p-5 rounded-xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] hover:border-[#C9C1FF] dark:hover:border-[rgba(143,124,255,0.35)] hover:shadow-lg transition-all duration-200 cursor-default">
            <div className="w-9 h-9 rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] flex items-center justify-center mb-4 group-hover:bg-[#EEEAFE] dark:group-hover:bg-[rgba(143,124,255,0.1)] transition-colors duration-200">
              <Icon className="w-4 h-4 text-[#8B8B95] group-hover:text-[#8F7CFF] transition-colors duration-200" />
            </div>
            <h3 className="text-sm font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] mb-1.5">{title}</h3>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] leading-relaxed">{desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}