import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, TrendingUp, Laptop, LifeBuoy, Handshake, CheckCircle2 } from 'lucide-react';
import { EnquiryType } from '../../../types/contact';

interface ContactHeroProps {
  onSelectEnquiry: (type: EnquiryType) => void;
  onScrollToForm: () => void;
}

interface NetworkNode {
  id: EnquiryType;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  x: number; // percentage in visual space
  y: number;
}

const NODES: NetworkNode[] = [
  {
    id: 'sales',
    label: 'SALES',
    subtitle: 'Growth & Workflows',
    icon: TrendingUp,
    description: 'Talk to us about how CoEmple can support your growth workflow.',
    x: 18,
    y: 22,
  },
  {
    id: 'demo',
    label: 'DEMO',
    subtitle: 'Platform Tour',
    icon: Laptop,
    description: 'See how the platform could fit your business.',
    x: 82,
    y: 22,
  },
  {
    id: 'support',
    label: 'SUPPORT',
    subtitle: 'Workspace Help',
    icon: LifeBuoy,
    description: 'Get help with your CoEmple workspace.',
    x: 18,
    y: 78,
  },
  {
    id: 'partnership',
    label: 'PARTNERSHIPS',
    subtitle: 'Ecosystem & Alliances',
    icon: Handshake,
    description: 'Explore integrations, strategic partnerships and collaboration.',
    x: 82,
    y: 78,
  },
];

export const ContactHero: React.FC<ContactHeroProps> = ({ onSelectEnquiry, onScrollToForm }) => {
  const [activeNode, setActiveNode] = useState<EnquiryType | null>('sales');

  const handleNodeClick = (id: EnquiryType) => {
    setActiveNode(id);
    onSelectEnquiry(id);
    onScrollToForm();
  };

  const selectedNodeData = NODES.find((n) => n.id === activeNode) || NODES[0];

  return (
    <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 overflow-hidden border-b border-[#E7E7EB] dark:border-[#27272F]">
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#8F7CFF]/5 dark:bg-[#8F7CFF]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Text & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Small eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#EEEAFE] dark:bg-[#8F7CFF]/15 text-[#6F5CE7] dark:text-[#C9C1FF] border border-[#8F7CFF]/25">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8F7CFF] animate-pulse" />
              CONTACT COEMPLE
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF] leading-[1.15]">
              Let’s build smarter growth.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#52525B] dark:text-[#A1A1AA] leading-relaxed max-w-xl">
              Whether you want to explore CoEmple, discuss your business requirements, get support, or explore a partnership, our team is here to help.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onScrollToForm}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-[#0B0B0D] dark:bg-[#8F7CFF] hover:bg-[#141417] dark:hover:bg-[#6F5CE7] transition-all shadow-subtle hover:shadow-md cursor-pointer group"
              >
                <span>Start a conversation</span>
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </button>

              <Link
                to="/features"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] hover:bg-[#F7F7F9] dark:hover:bg-[#1A1A1F] transition-colors"
              >
                <span>Explore CoEmple</span>
                <ArrowRight className="h-4 w-4 text-[#8B8B95]" />
              </Link>
            </div>

            {/* Trust highlights under hero buttons */}
            <div className="pt-4 border-t border-[#E7E7EB] dark:border-[#27272F] grid grid-cols-3 gap-4 text-left">
              <div>
                <div className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Direct Routing</div>
                <div className="text-[11px] text-[#8B8B95]">Sent straight to specialists</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Strict Confidentiality</div>
                <div className="text-[11px] text-[#8B8B95]">Protected business context</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Tailored Scopes</div>
                <div className="text-[11px] text-[#8B8B95]">Customized growth reviews</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Communication Network Visual */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-lg relative p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] shadow-sm">
              {/* Communication Visual Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7E7EB] dark:border-[#27272F]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#8F7CFF]" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                    Communication Network
                  </span>
                </div>
                <span className="text-[11px] text-[#8B8B95]">Hover or click a node</span>
              </div>

              {/* Network Diagram Container */}
              <div className="relative w-full h-[320px] sm:h-[340px] select-none">
                {/* SVG connection lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8F7CFF" stopOpacity="0.4" />
                      <stop offset="50%" stopColor="#6F5CE7" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#8F7CFF" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>

                  {/* Connect Center (50, 50) to each node */}
                  {NODES.map((node) => {
                    const isHovered = activeNode === node.id;
                    return (
                      <g key={node.id}>
                        <line
                          x1="50"
                          y1="50"
                          x2={node.x}
                          y2={node.y}
                          stroke={isHovered ? '#8F7CFF' : 'currentColor'}
                          strokeWidth={isHovered ? '0.75' : '0.4'}
                          strokeDasharray={isHovered ? 'none' : '1, 1'}
                          className={`transition-colors duration-300 ${
                            isHovered ? 'text-[#8F7CFF]' : 'text-[#E7E7EB] dark:text-[#27272F]'
                          }`}
                        />
                        {isHovered && (
                          <circle
                            cx={(50 + node.x) / 2}
                            cy={(50 + node.y) / 2}
                            r="0.8"
                            fill="#8F7CFF"
                            className="animate-ping origin-center"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Central Node: COEMPLE */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                  <div className="relative flex items-center justify-center h-20 w-20 rounded-2xl bg-[#0B0B0D] dark:bg-[#1A1A1F] border-2 border-[#8F7CFF] shadow-lg text-white overflow-hidden">
                    <div className="flex flex-col items-center text-center">
                      <img src="/logo.svg" alt="CoEmple" className="h-10 w-10 object-contain mb-0.5" />
                      <span className="text-[10px] font-bold tracking-wider text-white">COEMPLE</span>
                    </div>
                    {/* Pulsing ring */}
                    <div className="absolute -inset-1 rounded-2xl border border-[#8F7CFF]/40 animate-pulse pointer-events-none" />
                  </div>
                </div>

                {/* Satellite Nodes */}
                {NODES.map((node) => {
                  const Icon = node.icon;
                  const isActive = activeNode === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => setActiveNode(node.id)}
                      onFocus={() => setActiveNode(node.id)}
                      onClick={() => handleNodeClick(node.id)}
                      style={{
                        top: `${node.y}%`,
                        left: `${node.x}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className={`absolute z-20 flex flex-col items-center p-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer focus:outline-none ${
                        isActive
                          ? 'bg-[#EEEAFE] dark:bg-[#201D35] border-2 border-[#8F7CFF] shadow-md scale-105'
                          : 'bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] hover:border-[#8F7CFF]/60 hover:scale-102'
                      }`}
                      title={`Click to contact ${node.label}`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                            isActive
                              ? 'bg-[#8F7CFF] text-white'
                              : 'bg-[#FFFFFF] dark:bg-[#27272F] text-[#52525B] dark:text-[#A1A1AA]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold tracking-tight text-[#0B0B0D] dark:text-[#FFFFFF]">
                            {node.label}
                          </div>
                          <div className="text-[9px] text-[#8B8B95] hidden sm:block">
                            {node.subtitle}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Context Card for Active Node */}
              <div className="mt-4 p-3.5 rounded-xl bg-[#F7F7F9] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] transition-all">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                        {selectedNodeData.label} Channel
                      </span>
                      <CheckCircle2 className="h-3 w-3 text-[#8F7CFF]" />
                    </div>
                    <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                      “{selectedNodeData.description}”
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNodeClick(selectedNodeData.id)}
                    className="shrink-0 text-xs font-semibold text-[#6F5CE7] dark:text-[#C9C1FF] hover:text-[#8F7CFF] flex items-center gap-1 mt-0.5"
                  >
                    <span>Connect</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
