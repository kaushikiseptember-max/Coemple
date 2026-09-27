import React from "react";
import { motion } from "framer-motion";
import { Navigation, Activity, BarChart3, TrendingUp } from "lucide-react";
import { cn } from "../../../lib/utils";
import { Section, FadeIn } from "./shared";

export default function WorkforceIntelligence() {
  return (
    <Section className="py-20 sm:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <FadeIn>
          <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">Workforce Intelligence</div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9] mb-4">Growth creates work.<br /><span className="text-[#8F7CFF]">CoEmple helps manage the team behind it.</span></h2>
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed mb-8">Once businesses generate more opportunities, they need to organize the people working on them. CoEmple gives managers visibility into workload, performance and team activity without requiring separate tools.</p>
          <div className="grid grid-cols-2 gap-3">
            {[{ icon: Navigation, title: "ASSIGN", desc: "Route leads and tasks to the right team members." },
              { icon: Activity, title: "MONITOR", desc: "Understand workload distribution and activity across the team." },
              { icon: BarChart3, title: "MEASURE", desc: "Track meaningful performance metrics for each person." },
              { icon: TrendingUp, title: "IMPROVE", desc: "Surface actionable patterns from team and opportunity data." }
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-4 rounded-xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] hover:border-[#C9C1FF] dark:hover:border-[rgba(143,124,255,0.3)] transition-all duration-200">
                <div className="w-7 h-7 rounded-md bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.1)] flex items-center justify-center mb-3"><Icon className="w-3.5 h-3.5 text-[#8F7CFF]" /></div>
                <div className="text-[11px] font-bold text-[#8F7CFF] uppercase tracking-wider mb-1">{title}</div>
                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B8B95] dark:text-[#71717A] mb-4">Employee performance view \u2014 demo data</div>
          <div className="space-y-4">
            {[{ name: "Priya Sharma", productivity: 91, leads: 80, replies: 56, qualified: 14, conversions: 5, revenue: "\u20B92.4L" },
              { name: "Rohan Mehta", productivity: 74, leads: 95, replies: 21, qualified: 7, conversions: 1, revenue: "\u20B960K" }
            ].map((emp) => (
              <div key={emp.name} className="p-5 rounded-xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417]">
                <div className="flex items-start justify-between mb-4">
                  <div><div className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">{emp.name}</div><div className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Sales Executive</div></div>
                  <div className={cn("text-lg font-bold mono-num", emp.productivity >= 85 ? "text-[#2D9B68]" : "text-[#D99727]")}>{emp.productivity}%</div>
                </div>
                <div className="w-full h-1.5 bg-[#F0F0F4] dark:bg-[#22222A] rounded-full mb-4">
                  <motion.div className="h-full rounded-full bg-[#8F7CFF]" initial={{ width: 0 }} whileInView={{ width: `${emp.productivity}%` }} transition={{ duration: 0.8, delay: 0.2 }} />
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {[{ l: "Leads", v: emp.leads }, { l: "Replies", v: emp.replies }, { l: "Qualified", v: emp.qualified }, { l: "Conversions", v: emp.conversions }, { l: "Revenue", v: emp.revenue }].map(({ l, v }) => (
                    <div key={l} className="text-center"><div className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">{v}</div><div className="text-[10px] text-[#8B8B95] dark:text-[#71717A]">{l}</div></div>
                  ))}
                </div>
              </div>
            ))}
            <div className="p-3.5 rounded-lg bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.08)] border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.2)]">
              <p className="text-xs text-[#4A3B99] dark:text-[#C9C1FF]">Priya handles fewer opportunities but converts a significantly higher proportion of qualified leads. CoEmple surfaces this pattern \u2014 the decision on what to do with it remains with the manager.</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}