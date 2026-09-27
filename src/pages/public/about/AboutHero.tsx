import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { cn } from "../../../lib/utils";
import { Section } from "./shared";

const SYSTEM_NODES = [
  { id: "discover", label: "DISCOVER", angle: 300, desc: "Identify potential opportunities that match your business criteria." },
  { id: "qualify", label: "QUALIFY", angle: 240, desc: "Prioritize opportunities based on fit, intent and available signals." },
  { id: "engage", label: "ENGAGE", angle: 180, desc: "AI-assisted conversations that gather context and requirements." },
  { id: "propose", label: "PROPOSE", angle: 120, desc: "Generate structured proposals from qualified opportunity data." },
  { id: "handoff", label: "HANDOFF", angle: 60, desc: "Move high-intent conversations to a human when judgment matters." },
  { id: "convert", label: "CONVERT", angle: 0, desc: "Close opportunities and capture revenue outcomes." },
  { id: "analyze", label: "ANALYZE", angle: 330, desc: "Turn activity into decisions with structured performance intelligence." },
  { id: "hire", label: "HIRE", angle: 150, desc: "Structure hiring requirements and prioritize candidates intelligently." },
  { id: "manage", label: "MANAGE", angle: 210, desc: "Track workload, performance and team activity in one place." },
  { id: "improve", label: "IMPROVE", angle: 270, desc: "Surface actionable patterns from team and opportunity data." },
];

function SystemVisualization() {
  const [hovered, setHovered] = useState<string | null>(null);
  const cx = 220, cy = 220, r = 155;
  const workforceIds = ["hire", "manage", "improve"];
  const nodePos = (angle: number) => ({
    x: cx + r * Math.cos((angle * Math.PI) / 180),
    y: cy + r * Math.sin((angle * Math.PI) / 180),
  });
  const hoveredNode = SYSTEM_NODES.find((n) => n.id === hovered);

  return (
    <div className="relative w-full flex flex-col items-center">
      <div className="relative" style={{ width: 440, height: 440, maxWidth: "100%" }}>
        <svg viewBox="0 0 440 440" className="w-full h-full" aria-label="CoEmple system visualization">
          {SYSTEM_NODES.map((node) => {
            const pos = nodePos(node.angle);
            const isActive = hovered === node.id;
            return (
              <line key={`line-${node.id}`} x1={cx} y1={cy} x2={pos.x} y2={pos.y}
                stroke={isActive ? "#8F7CFF" : "#27272F"} strokeWidth={isActive ? 1.5 : 0.75}
                strokeDasharray={isActive ? "0" : "4 4"} className="transition-all duration-300" />
            );
          })}
          <circle cx={cx} cy={cy} r={28} fill="none" stroke="#8F7CFF" strokeWidth="0.5" opacity="0.3">
            <animate attributeName="r" values="28;36;28" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx={cx} cy={cy} r={24} fill="#0B0B0D" stroke="#8F7CFF" strokeWidth="1.5" />
          <text x={cx} y={cy - 4} textAnchor="middle" fill="#8F7CFF" fontSize="5" fontWeight="700" letterSpacing="0.8">COEMPLE</text>
          <text x={cx} y={cy + 5} textAnchor="middle" fill="#8F7CFF" fontSize="4" letterSpacing="0.5">INTELLIGENCE</text>
          {SYSTEM_NODES.map((node) => {
            const pos = nodePos(node.angle);
            const isActive = hovered === node.id;
            const isWf = workforceIds.includes(node.id);
            return (
              <g key={node.id} onMouseEnter={() => setHovered(node.id)} onMouseLeave={() => setHovered(null)}
                className="cursor-pointer" role="button" aria-label={node.label} tabIndex={0}
                onFocus={() => setHovered(node.id)} onBlur={() => setHovered(null)}>
                <circle cx={pos.x} cy={pos.y} r={isActive ? 18 : 16}
                  fill={isActive ? "#8F7CFF" : isWf ? "#141417" : "#1A1A1F"}
                  stroke={isActive ? "#8F7CFF" : isWf ? "#6F5CE7" : "#27272F"}
                  strokeWidth={isActive ? 1.5 : 1} className="transition-all duration-200" />
                <text x={pos.x} y={pos.y + 1} textAnchor="middle" dominantBaseline="middle"
                  fill={isActive ? "#FFFFFF" : "#A1A1AA"} fontSize="4.2" fontWeight="700"
                  letterSpacing="0.4" className="pointer-events-none select-none">{node.label}</text>
              </g>
            );
          })}
        </svg>
        <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-4 text-[10px] text-[#8B8B95] dark:text-[#71717A]">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full border border-[#27272F] bg-[#1A1A1F]" />Growth</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full border border-[#6F5CE7] bg-[#141417]" />Workforce</span>
        </div>
      </div>
      <div className="h-14 flex items-center justify-center mt-2">
        <AnimatePresence mode="wait">
          {hoveredNode ? (
            <motion.div key={hoveredNode.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="text-center">
              <div className="text-xs font-bold text-[#8F7CFF] mb-0.5">{hoveredNode.label}</div>
              <div className="text-xs text-[#52525B] dark:text-[#A1A1AA] max-w-xs">{hoveredNode.desc}</div>
            </motion.div>
          ) : (
            <motion.div key="default" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-[#8B8B95] dark:text-[#71717A]">Hover a node to explore</motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function AboutHero() {
  return (
    <Section className="pt-20 sm:pt-28 pb-16 sm:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-6 lg:space-y-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.3)] bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.08)] px-3 py-1 mb-5">
              <span className="text-[11px] font-semibold text-[#6F5CE7] dark:text-[#C9C1FF] uppercase tracking-wider">About CoEmple</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9] leading-[1.1]">
              The intelligence layer behind{" "}<span className="text-[#8F7CFF]">business growth.</span>
            </h1>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="space-y-4">
            <p className="text-base sm:text-lg text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              CoEmple brings opportunity discovery, AI-assisted sales, customer qualification, reporting, workforce intelligence and recruitment into one connected workspace.
            </p>
            <p className="text-sm text-[#8B8B95] dark:text-[#71717A] leading-relaxed">
              Built for businesses that want to spend less time searching, sorting and repeating — and more time growing.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="flex flex-col sm:flex-row gap-3">
            <Link to="/app/dashboard"><Button variant="lavender" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>Explore CoEmple</Button></Link>
            <a href="#how-it-works"><Button variant="outline" size="lg" rightIcon={<ChevronDown className="w-4 h-4" />}>See how it works</Button></a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.35 }} className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E7E7EB] dark:border-[#27272F]">
            {[{ label: "Workflow stages", value: "10+" }, { label: "Intelligence modules", value: "6" }, { label: "Credit-based actions", value: "\u221E" }].map((s) => (
              <div key={s.label}><div className="text-xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">{s.value}</div><div className="text-[11px] text-[#8B8B95] dark:text-[#71717A] mt-0.5">{s.label}</div></div>
            ))}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="flex justify-center">
          <div className="w-full max-w-[460px] rounded-2xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] p-6 shadow-lg">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B8B95] dark:text-[#71717A] mb-4">CoEmple System Map</div>
            <SystemVisualization />
          </div>
        </motion.div>
      </div>
    </Section>
  );
}