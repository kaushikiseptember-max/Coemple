import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, MapPin, CheckCircle2 } from "lucide-react";
import { cn } from "../../../lib/utils";
import { ScoreBadge } from "../../../components/common/ScoreBadge";
import { Section, FadeIn } from "./shared";

const STEPS = [
  { id: "discovery", label: "Discovery" },
  { id: "research", label: "Research" },
  { id: "qualification", label: "Qualification" },
  { id: "conversation", label: "Conversation" },
  { id: "handoff", label: "Handoff" },
  { id: "proposal", label: "Proposal" },
  { id: "outcome", label: "Outcome" },
];

const MSGS = [
  { sender: "customer", text: "We are looking for an e-commerce website and want to launch within a month." },
  { sender: "ai", text: "Thanks. To recommend the right approach, could you share your approximate budget and whether you already have a payment gateway provider?" },
  { sender: "customer", text: "Budget is around \u20B960,000 to \u20B980,000. We use Razorpay. We need the site live in 30 days." },
];

export default function ProductJourney() {
  const [step, setStep] = useState(0);
  const [handoffTaken, setHandoffTaken] = useState(false);
  const [visibleMsgs, setVisibleMsgs] = useState(1);

  useEffect(() => {
    if (step !== 3) return;
    const t = setInterval(() => {
      setVisibleMsgs((p) => { if (p >= MSGS.length) { clearInterval(t); return p; } return p + 1; });
    }, 1000);
    return () => clearInterval(t);
  }, [step]);

  const goToStep = (newStep: number) => {
    setStep(newStep);
    setHandoffTaken(false);
    setVisibleMsgs(1);
  };

  return (
    <Section id="product-journey" className="py-20 sm:py-28">
      <FadeIn className="text-center max-w-2xl mx-auto mb-10">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">CoEmple in Action</div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">A complete opportunity, step by step.</h2>
        <p className="mt-3 text-sm text-[#52525B] dark:text-[#A1A1AA]">Demo scenario: Nova Digital, a web development agency, using CoEmple.
          <span className="text-[11px] text-[#8B8B95] dark:text-[#71717A] block mt-1">All data shown is fictional and for demonstration only.</span></p>
      </FadeIn>

      <div className="flex overflow-x-auto gap-1 p-1 mb-6 rounded-xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#141417] w-fit mx-auto">
        {STEPS.map((s, i) => (
          <button key={s.id} type="button" onClick={() => goToStep(i)}
            className={cn("px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200",
              step === i ? "bg-[#8F7CFF] text-white shadow-sm" : "text-[#71717A] dark:text-[#A1A1AA] hover:text-[#0B0B0D] dark:hover:text-[#F7F7F9]")}>
            {String(i + 1).padStart(2, "0")} {s.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}
          className="rounded-2xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] overflow-hidden">

          {step === 0 && (
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                <div><div className="text-[11px] font-bold uppercase tracking-widest text-[#8F7CFF] mb-1">Step 01 — Discovery</div><h3 className="text-lg font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">Ranked Opportunity Identified</h3></div>
                <ScoreBadge score={92} label="High Intent" size="lg" showIcon />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] space-y-3">
                  <div className="flex items-center gap-2"><Building2 className="w-4 h-4 text-[#8F7CFF]" /><span className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">ABC Retail</span></div>
                  <div className="flex items-center gap-2 text-xs text-[#71717A] dark:text-[#A1A1AA]"><MapPin className="w-3.5 h-3.5" />Delhi, India</div>
                  <div className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Industry: Retail</div>
                  <div className="text-xs font-medium text-[#8F7CFF]">Potential: E-commerce development</div>
                </div>
                <div className="p-4 rounded-xl bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F]">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B8B95] dark:text-[#71717A] mb-3">Opportunity Signals</div>
                  <div className="space-y-2">
                    {["Active business", "Relevant service fit", "Recent online activity", "Strong category match"].map((s) => (
                      <div key={s} className="flex items-center gap-2 text-xs text-[#52525B] dark:text-[#A1A1AA]"><CheckCircle2 className="w-3.5 h-3.5 text-[#2D9B68] shrink-0" />{s}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="p-6 sm:p-8">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#8F7CFF] mb-1">Step 02 — Research</div>
              <h3 className="text-lg font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mb-6">AI-gathered business profile</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[{ l: "Company", v: "ABC Retail" }, { l: "Industry", v: "Retail" }, { l: "Location", v: "Delhi, India" }, { l: "Requirement", v: "E-commerce website" }, { l: "Estimated opportunity", v: "\u20B960,000 \u2013 \u20B980,000", h: true }, { l: "Source", v: "Public business signals" }].map(({ l, v, h }) => (
                  <div key={l} className="flex justify-between items-start p-3 rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F]">
                    <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">{l}</span>
                    <span className={cn("text-xs font-semibold text-right", h ? "text-[#8F7CFF]" : "text-[#0B0B0D] dark:text-[#F7F7F9]")}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="p-6 sm:p-8">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#8F7CFF] mb-1">Step 03 — Qualification</div>
              <h3 className="text-lg font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mb-6">Intent assessment</h3>
              <div className="p-6 rounded-xl bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] text-center mb-6">
                <div className="text-3xl font-bold text-[#2D9B68] mb-1">High Purchase Intent</div>
                <p className="text-sm text-[#71717A] dark:text-[#A1A1AA] max-w-md mx-auto">Strong service relevance, active business signals and a clear implementation requirement.</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[{ l: "Service fit", v: 94 }, { l: "Intent signal", v: 88 }, { l: "Activity score", v: 82 }].map(({ l, v }) => (
                  <div key={l} className="p-3 rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] text-center">
                    <div className="text-xl font-bold text-[#8F7CFF] mono-num">{v}</div>
                    <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] mt-0.5">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#E7E7EB] dark:divide-[#27272F]">
              <div className="lg:col-span-2 p-6">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#8F7CFF] mb-4">Step 04 — Conversation</div>
                <div className="space-y-3">
                  {MSGS.slice(0, visibleMsgs).map((msg, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                      className={cn("flex gap-2", msg.sender === "customer" ? "justify-start" : "justify-end")}>
                      <div className={cn("max-w-[80%] rounded-xl px-4 py-2.5 text-xs",
                        msg.sender === "customer"
                          ? "bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] text-[#0B0B0D] dark:text-[#F7F7F9]"
                          : "bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.12)] border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.25)] text-[#4A3B99] dark:text-[#C9C1FF]")}>
                        {msg.sender === "ai" && (<div className="flex items-center gap-1 mb-1"><span className="text-[10px] font-bold text-[#8F7CFF] uppercase tracking-wider">CoEmple AI</span></div>)}
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="p-5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#8B8B95] dark:text-[#71717A] mb-4">Captured Information</div>
                <div className="space-y-2.5">
                  {[{ l: "Company", v: "ABC Retail", f: true }, { l: "Requirement", v: "E-commerce website", f: visibleMsgs >= 1 }, { l: "Budget", v: "\u20B960K \u2013 \u20B980K", f: visibleMsgs >= 3 }, { l: "Timeline", v: "30 days", f: visibleMsgs >= 3 }, { l: "Payment gateway", v: "Razorpay", f: visibleMsgs >= 3 }, { l: "Intent", v: "High", f: visibleMsgs >= 3 }].map(({ l, v, f }) => (
                    <div key={l} className="flex justify-between items-center">
                      <span className="text-[11px] text-[#8B8B95] dark:text-[#71717A]">{l}</span>
                      <span className={cn("text-[11px] font-semibold", f ? "text-[#0B0B0D] dark:text-[#F7F7F9]" : "text-[#E7E7EB] dark:text-[#27272F]")}>{f ? v : "\u2014"}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="p-6 sm:p-8">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#8F7CFF] mb-1">Step 05 — Human Handoff</div>
              <h3 className="text-lg font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mb-6">High-intent opportunity detected</h3>
              <div className="p-5 rounded-xl bg-[#EBF7F0] dark:bg-[rgba(45,155,104,0.08)] border border-[#A7D8BC] dark:border-[rgba(45,155,104,0.25)] mb-6">
                <div className="flex items-center gap-2 mb-2"><CheckCircle2 className="w-4 h-4 text-[#2D9B68]" /><span className="text-sm font-semibold text-[#1E774E] dark:text-[#4ADE80]">Recommended action: Assign to Sales</span></div>
                <p className="text-xs text-[#2D9B68] dark:text-[#86EFAC]">Conversation context, requirements and intent signals have been packaged for your team.</p>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <AnimatePresence mode="wait">
                  {!handoffTaken ? (
                    <motion.div key="ai" initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.1)] border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.25)]">
                      <span className="w-2 h-2 rounded-full bg-[#8F7CFF] animate-pulse" /><span className="text-xs font-semibold text-[#6F5CE7] dark:text-[#C9C1FF]">AI ACTIVE</span>
                    </motion.div>
                  ) : (
                    <motion.div key="human" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EBF7F0] dark:bg-[rgba(45,155,104,0.1)] border border-[#A7D8BC] dark:border-[rgba(45,155,104,0.25)]">
                      <span className="w-2 h-2 rounded-full bg-[#2D9B68]" /><span className="text-xs font-semibold text-[#1E774E] dark:text-[#4ADE80]">HUMAN HANDOFF</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <button type="button" onClick={() => setHandoffTaken(true)} disabled={handoffTaken}
                className={cn("px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200",
                  handoffTaken ? "bg-[#2D9B68] text-white cursor-default" : "bg-[#8F7CFF] text-white hover:bg-[#7D68FC] active:bg-[#6F5CE7] cursor-pointer shadow-sm")}>
                {handoffTaken ? "Conversation taken over" : "Take over conversation"}
              </button>
            </div>
          )}

          {step === 5 && (
            <div className="p-6 sm:p-8">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#8F7CFF] mb-1">Step 06 — Proposal</div>
              <h3 className="text-lg font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mb-6">Proposal preview</h3>
              <div className="p-6 rounded-xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F]">
                <div className="flex justify-between items-start mb-4">
                  <div><div className="text-xs text-[#71717A] dark:text-[#A1A1AA]">For ABC Retail</div><div className="text-lg font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mt-0.5">E-commerce Platform</div></div>
                  <div className="text-2xl font-bold text-[#8F7CFF] mono-num">{"\u20B975,000"}</div>
                </div>
                <div className="space-y-1.5">
                  {[{ l: "Prepared", d: true }, { l: "Human reviewed", d: true }, { l: "Sent", d: false }].map(({ l, d }) => (
                    <div key={l} className="flex items-center gap-2 text-xs"><CheckCircle2 className={cn("w-3.5 h-3.5", d ? "text-[#2D9B68]" : "text-[#E7E7EB] dark:text-[#27272F]")} /><span className={d ? "text-[#52525B] dark:text-[#A1A1AA]" : "text-[#C9C1FF] dark:text-[#A1A1AA]"}>{l}</span></div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="p-6 sm:p-8">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#8F7CFF] mb-1">Step 07 — Outcome</div>
              <div className="text-center py-8">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#EBF7F0] dark:bg-[rgba(45,155,104,0.1)] border border-[#A7D8BC] dark:border-[rgba(45,155,104,0.3)] mb-6">
                  <CheckCircle2 className="w-7 h-7 text-[#2D9B68]" />
                  <div className="text-left"><div className="text-xs text-[#2D9B68] font-semibold">Deal status</div><div className="text-2xl font-bold text-[#1E774E] dark:text-[#4ADE80]">Deal Won</div></div>
                </motion.div>
                <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                  {[{ l: "Revenue", v: "\u20B975,000" }, { l: "Days to close", v: "18" }, { l: "AI stages", v: "4 / 7" }].map(({ l, v }) => (
                    <div key={l} className="p-3 rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F]">
                      <div className="text-lg font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">{v}</div><div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] mt-0.5">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between items-center mt-4">
        <button type="button" onClick={() => goToStep(Math.max(0, step - 1))} disabled={step === 0} className="text-xs font-semibold text-[#8B8B95] hover:text-[#0B0B0D] dark:hover:text-[#F7F7F9] disabled:opacity-30 transition-colors">Previous</button>
        <div className="flex gap-1.5">
          {STEPS.map((_, i) => (<button key={i} type="button" onClick={() => goToStep(i)} className={cn("w-1.5 h-1.5 rounded-full transition-all duration-200", i === step ? "bg-[#8F7CFF] w-4" : "bg-[#E7E7EB] dark:bg-[#27272F]")} />))}
        </div>
        <button type="button" onClick={() => goToStep(Math.min(STEPS.length - 1, step + 1))} disabled={step === STEPS.length - 1} className="text-xs font-semibold text-[#8B8B95] hover:text-[#0B0B0D] dark:hover:text-[#F7F7F9] disabled:opacity-30 transition-colors">Next</button>
      </div>
    </Section>
  );
}