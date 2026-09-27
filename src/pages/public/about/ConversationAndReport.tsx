import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, FileText, ArrowRight, UserCheck, Clock, MapPin, DollarSign, CheckCircle2 } from 'lucide-react';
import { Section, FadeIn } from './shared';
import { Button } from '../../../components/ui/Button';
import { ScoreBadge } from '../../../components/common/ScoreBadge';

const CHAT_EXCHANGE = [
  {
    sender: 'customer',
    senderName: 'Rahul Sharma',
    time: '10:14 AM',
    text: 'Hello, we operate ABC Retail in Delhi. We currently have physical stores and want to launch a custom e-commerce storefront with online payments.',
  },
  {
    sender: 'ai',
    senderName: 'CoEmple Growth Agent',
    time: '10:15 AM',
    text: 'Great to connect, Rahul! To map out the best architecture, what is your approximate launch timeline, and do you already have payment processing in mind?',
  },
  {
    sender: 'customer',
    senderName: 'Rahul Sharma',
    time: '10:17 AM',
    text: 'We are targeting a launch within 30 days before our festive rush. Budget is around ₹60,000 to ₹80,000. We already have Razorpay active.',
  },
  {
    sender: 'ai',
    senderName: 'CoEmple Growth Agent',
    time: '10:18 AM',
    text: 'Understood. Custom store with catalog sync, Razorpay integration, and a 30-day go-live sits comfortably in your ₹60k–₹80k window. I have compiled these specifications for our senior solutions lead to review.',
  },
];

export const ConversationSection: React.FC = () => {
  return (
    <Section className="py-20 sm:py-28">
      <FadeIn className="text-center max-w-3xl mx-auto mb-14">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#8B8B95] dark:text-[#71717A] mb-3">
          Contextual Engagement
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
          Every conversation should move the{' '}
          <span className="text-[#8F7CFF]">opportunity forward.</span>
        </h2>
        <p className="mt-4 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
          Not another generic chatbot. CoEmple functions as an executive business communication interface that actively collects, structures, and validates commercial parameters in real time.
        </p>
      </FadeIn>

      <div className="rounded-2xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] shadow-xl overflow-hidden">
        {/* Window Topbar */}
        <div className="flex flex-wrap items-center justify-between border-b border-[#E7E7EB] dark:border-[#27272F] px-5 py-3.5 bg-[#F7F7F9] dark:bg-[#1A1A1F]">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#D94B5B]/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#D99727]/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#2D9B68]/80" />
            </div>
            <span className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
              Inbound Channel • ABC Retail (Delhi)
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.12)] text-[#6F5CE7] dark:text-[#C9C1FF] font-medium">
              Autonomous Extraction Active
            </span>
            <ScoreBadge score={92} label="Intent Score" size="sm" />
          </div>
        </div>

        {/* Chat UI Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
          {/* Left: Chat stream */}
          <div className="lg:col-span-7 p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417]">
            <div className="space-y-4">
              {CHAT_EXCHANGE.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${msg.sender === 'customer' ? 'items-start' : 'items-end'}`}
                >
                  <div className="flex items-center gap-2 mb-1 text-[11px] text-[#8B8B95] dark:text-[#71717A]">
                    <span className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{msg.senderName}</span>
                    <span>• {msg.time}</span>
                  </div>
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-xs leading-relaxed ${
                      msg.sender === 'customer'
                        ? 'bg-[#F7F7F9] dark:bg-[#1A1A1F] text-[#0B0B0D] dark:text-[#F7F7F9] border border-[#E7E7EB] dark:border-[#27272F]'
                        : 'bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.12)] text-[#0B0B0D] dark:text-[#F7F7F9] border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.25)]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#E7E7EB] dark:border-[#27272F] flex items-center justify-between text-xs text-[#8B8B95] dark:text-[#71717A]">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2D9B68] animate-pulse" />
                Live conversation stream monitored by CoEmple
              </span>
              <span className="font-medium text-[#8F7CFF]">4 data points captured</span>
            </div>
          </div>

          {/* Right: Real-time Structured Lead Intelligence */}
          <div className="lg:col-span-5 p-6 bg-[#F7F7F9] dark:bg-[#1A1A1F] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#6F5CE7] dark:text-[#C9C1FF]">
                  Live Structured Intelligence
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:text-[#4ADE80]">
                  Verified Context
                </span>
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Name', value: 'Rahul Sharma', icon: UserCheck },
                  { label: 'Company', value: 'ABC Retail', icon: MessageSquare },
                  { label: 'Requirement', value: 'Custom E-commerce Platform', icon: FileText },
                  { label: 'Budget', value: '₹60,000 – ₹80,000 INR', icon: DollarSign, highlight: true },
                  { label: 'Timeline', value: '30 Days (Before Diwali rush)', icon: Clock },
                  { label: 'Location', value: 'Delhi, India', icon: MapPin },
                  { label: 'Intent', value: 'High (Immediate budget & timeline)', icon: CheckCircle2, badge: 'High' },
                  { label: 'Next Action', value: 'Human Sales Handoff & Proposal Dispatch', icon: ArrowRight, action: true },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Icon className="w-3.5 h-3.5 text-[#8F7CFF] shrink-0" />
                        <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">{item.label}</span>
                      </div>
                      <div className="text-right">
                        {item.badge ? (
                          <span className="text-xs font-bold text-[#2D9B68] bg-[#EBF7F0] dark:bg-[rgba(45,155,104,0.15)] px-2 py-0.5 rounded">
                            {item.value}
                          </span>
                        ) : item.action ? (
                          <span className="text-xs font-semibold text-[#8F7CFF]">{item.value}</span>
                        ) : (
                          <span
                            className={`text-xs font-semibold ${
                              item.highlight
                                ? 'text-[#8F7CFF] mono-num'
                                : 'text-[#0B0B0D] dark:text-[#F7F7F9]'
                            }`}
                          >
                            {item.value}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E7E7EB] dark:border-[#27272F]">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#71717A] dark:text-[#A1A1AA]">Intelligence Confidence:</span>
                <span className="font-bold text-[#2D9B68]">96% Match Accuracy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export const ReportSection: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(true);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setIsGenerated(true);
    }, 1200);
  };

  return (
    <Section dark className="py-20 sm:py-28">
      <FadeIn className="text-center max-w-3xl mx-auto mb-14">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#6F5CE7] mb-3">
          Automated Extraction
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F7F7F9]">
          Turn conversations into{' '}
          <span className="text-[#8F7CFF]">usable business intelligence.</span>
        </h2>
        <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
          No team member should spend hours deciphering long chat logs or manually drafting briefs. CoEmple instantly parses discourse into executive decision sheets.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left: Raw Conversation Snippet */}
        <div className="rounded-xl border border-[#27272F] bg-[#141417] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#27272F] pb-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#8F7CFF]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#F7F7F9]">
                Raw Conversation Feed
              </span>
            </div>
            <span className="text-[11px] text-[#71717A]">Rahul Sharma • ABC Retail</span>
          </div>

          <div className="space-y-3 font-mono text-[11px] text-[#A1A1AA] bg-[#0B0B0D] p-4 rounded-lg border border-[#27272F] leading-relaxed">
            <p><span className="text-[#8F7CFF]">10:14:02 &gt;</span> &quot;We want to launch an e-commerce website for our Delhi store.&quot;</p>
            <p><span className="text-[#2D9B68]">10:15:10 &gt;</span> &quot;Need it live in 30 days before Diwali festive sales.&quot;</p>
            <p><span className="text-[#8F7CFF]">10:16:44 &gt;</span> &quot;Budget approved between ₹60,000 and ₹80,000 INR.&quot;</p>
            <p><span className="text-[#2D9B68]">10:17:30 &gt;</span> &quot;Razorpay already set up. Send us a formal proposal.&quot;</p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-[#71717A]">
              Flow: Conversation → extract → structure → report
            </span>
            <Button
              variant="lavender"
              size="sm"
              onClick={handleGenerate}
              isLoading={isGenerating}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              {isGenerating ? 'Synthesizing...' : 'Generate Report'}
            </Button>
          </div>
        </div>

        {/* Right: Structured Executive Report Document */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {isGenerated ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="rounded-xl border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.3)] bg-[#FFFFFF] dark:bg-[#141417] p-6 shadow-2xl space-y-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#8F7CFF]">
                      COEMPLE QUALIFIED BRIEF
                    </div>
                    <h3 className="text-base font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      Commercial Requirement Document
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:text-[#4ADE80] text-xs font-bold">
                    Verified High Intent
                  </span>
                </div>

                {/* Grid of Extracted Data */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F]">
                    <span className="text-[10px] text-[#71717A] dark:text-[#A1A1AA] uppercase">Customer</span>
                    <p className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Rahul Sharma</p>
                  </div>
                  <div className="p-2.5 rounded bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F]">
                    <span className="text-[10px] text-[#71717A] dark:text-[#A1A1AA] uppercase">Company</span>
                    <p className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">ABC Retail</p>
                  </div>
                  <div className="p-2.5 rounded bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F]">
                    <span className="text-[10px] text-[#71717A] dark:text-[#A1A1AA] uppercase">Budget Bracket</span>
                    <p className="font-bold text-[#8F7CFF] mono-num">₹60,000 – ₹80,000</p>
                  </div>
                  <div className="p-2.5 rounded bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F]">
                    <span className="text-[10px] text-[#71717A] dark:text-[#A1A1AA] uppercase">Delivery Timeline</span>
                    <p className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">30 Days Guaranteed</p>
                  </div>
                  <div className="p-2.5 rounded bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F]">
                    <span className="text-[10px] text-[#71717A] dark:text-[#A1A1AA] uppercase">Location</span>
                    <p className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Delhi, India</p>
                  </div>
                  <div className="p-2.5 rounded bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F]">
                    <span className="text-[10px] text-[#71717A] dark:text-[#A1A1AA] uppercase">Next Step</span>
                    <p className="font-semibold text-[#2D9B68]">Human Follow-up</p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.08)] border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.2)] text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  <span className="font-semibold text-[#6F5CE7] dark:text-[#C9C1FF]">Scope Summary:</span> Turnkey e-commerce storefront with integrated Razorpay payment gateway, inventory management sync, and delivery schedule geared for upcoming Diwali demand.
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
};
