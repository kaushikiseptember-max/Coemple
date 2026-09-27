import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import {
  Compass,
  MessageSquare,
  FileText,
  TrendingUp,
  UserCheck,
  UserPlus,
  ArrowRight,
  ShieldCheck,
  Zap,
  Target,
} from 'lucide-react';

export const FeaturesPage: React.FC = () => {
  const featureBlocks = [
    {
      icon: Compass,
      title: 'Opportunity Discovery Engine',
      category: 'Growth Intelligence',
      description:
        'Continuous market scanner that monitors company signals, search volumes, domain registrations, and RFP announcements to find businesses in immediate need of your services.',
      highlights: [
        'Multi-signal relevance scoring',
        'Location and industry geo-filtering',
        'Estimated opportunity budget ranges',
        '1-click addition to CRM pipeline',
      ],
    },
    {
      icon: MessageSquare,
      title: 'AI Sales Agent & Human Handoff',
      category: 'Growth Intelligence',
      description:
        'Context-aware conversational agent that initiates natural outreach across WhatsApp and Email, extracts budget constraints and timelines, and passes hot leads to your human team.',
      highlights: [
        'Instant response time (under 3 seconds)',
        'Budget and timeline qualification',
        'Transparent handoff alert banners',
        'Manual takeover with 1 click',
      ],
    },
    {
      icon: FileText,
      title: 'AI Proposal Studio',
      category: 'Growth Intelligence',
      description:
        'Generate structured, milestone-based commercial proposals directly from qualifying conversation notes. Edit scope, adjust deliverables, and send in seconds.',
      highlights: [
        'AI tone refinement & expansion tools',
        'Automatic INR milestone schedules',
        'Real-time client view telemetry',
        'PDF export and shareable links',
      ],
    },
    {
      icon: UserCheck,
      title: 'Workforce Productivity & Workload Balancer',
      category: 'Workforce Intelligence',
      description:
        'Full visibility into employee lead allocation, response speed, qualification rates, and closed revenue. Rebalance overburdened reps to optimize deal velocity.',
      highlights: [
        'Individual productivity index scoring',
        'Dynamic workload re-allocation',
        'Deal-to-close velocity tracking',
        'AI sales performance insights',
      ],
    },
    {
      icon: UserPlus,
      title: 'AI Recruitment & Candidate Comparison',
      category: 'Workforce Intelligence',
      description:
        'Match incoming talent against specific technical and domain requirements. Compare top candidates side-by-side with transparent rationale rather than opaque black-box AI scores.',
      highlights: [
        'Deep skill taxonomy alignment',
        'Experience & salary fit matrix',
        'Side-by-side comparison matrix',
        'Human-in-the-loop hiring decisions',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Acquisition & Revenue Analytics',
      category: 'Intelligence & Analytics',
      description:
        'Comprehensive telemetry covering lead sources, funnel drop-offs, rep performance, and monthly revenue forecasts.',
      highlights: [
        'Full customer journey funnel analysis',
        'Revenue trajectory forecasting',
        'Lead channel efficiency breakdown',
        'Automated executive weekly reports',
      ],
    },
  ];

  return (
    <div className="py-12 sm:py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] text-[#6F5CE7] dark:text-[#C9C1FF] px-3 py-1 text-xs font-semibold">
          <span>Platform Capabilities</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
          Everything you need to scale customer acquisition and team output.
        </h1>
        <p className="text-sm sm:text-base text-[#71717A] dark:text-[#A1A1AA]">
          CoEmple unifies lead discovery, sales automation, and hiring intelligence into a calm, enterprise-grade operating system.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {featureBlocks.map((block, idx) => {
          const Icon = block.icon;
          return (
            <Card key={idx} className="p-8 flex flex-col justify-between hover:shadow-card transition-shadow">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-lg bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] text-[#6F5CE7] dark:text-[#C9C1FF]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#8F7CFF]">
                    {block.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  {block.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                  {block.description}
                </p>

                <div className="pt-2 border-t border-[#E7E7EB] dark:border-[#27272F] space-y-2">
                  {block.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2 text-xs text-[#0B0B0D] dark:text-[#F7F7F9]">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#8F7CFF]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4">
                <Link to="/app/dashboard">
                  <Button size="sm" variant="outline" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    Experience in Demo App
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="rounded-xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] p-8 text-center space-y-4">
        <h3 className="text-xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
          Experience the live platform today.
        </h3>
        <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] max-w-md mx-auto">
          No credit card required. Explore real discovery signals, message threads, and candidate matches.
        </p>
        <Link to="/app/dashboard">
          <Button size="md" variant="lavender" rightIcon={<ArrowRight className="w-4 h-4" />}>
            Launch Live Workspace
          </Button>
        </Link>
      </div>
    </div>
  );
};
