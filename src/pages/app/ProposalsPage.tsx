import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { Proposal } from '../../types';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { formatINR, timeAgo } from '../../lib/utils';
import {
  FileText,
  Plus,
  ArrowRight,
  Eye,
  Send,
  CheckCircle2,
  Download,
  Calendar,
  Building2,
} from 'lucide-react';

export const ProposalsPage: React.FC = () => {
  const navigate = useNavigate();
  const { proposals, leads, createProposalForLead } = useAppStore();
  const [filter, setFilter] = useState<'all' | 'draft' | 'sent' | 'opened' | 'accepted'>('all');

  const filteredProposals = proposals.filter((p) => {
    if (filter === 'all') return true;
    return p.status === filter;
  });

  const handleCreateNew = () => {
    const unproposedLead = leads.find((l) => !proposals.some((p) => p.leadId === l.id)) || leads[0];
    const newProp = createProposalForLead(unproposedLead.id, {
      title: `E-Commerce & Digital Growth Package for ${unproposedLead.company.name}`,
      totalAmount: unproposedLead.budgetMax || 80000,
    });
    navigate(`/app/proposals/${newProp.id}`);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
              Proposal Studio
            </h1>
            <span className="rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] px-2.5 py-0.5 text-[10px] font-bold text-[#6F5CE7] dark:text-[#C9C1FF]">
              {proposals.length} Proposals
            </span>
          </div>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            AI-assisted commercial proposals with milestone pricing, deliverable scopes and real-time view telemetry.
          </p>
        </div>

        <Button
          size="sm"
          variant="lavender"
          onClick={handleCreateNew}
          leftIcon={<Plus className="w-3.5 h-3.5" />}
        >
          Generate New Proposal
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E7E7EB] dark:border-[#27272F] pb-2 text-xs">
        {(['all', 'draft', 'sent', 'opened', 'accepted'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded px-3 py-1.5 font-semibold capitalize transition-all ${
              filter === f
                ? 'bg-[#8F7CFF] text-white shadow-subtle'
                : 'text-[#71717A] dark:text-[#A1A1AA] hover:text-[#0B0B0D] hover:bg-[#F0F0F4] dark:hover:bg-[#1A1A1F]'
            }`}
          >
            {f === 'all' ? `All Proposals (${proposals.length})` : f}
          </button>
        ))}
      </div>

      {/* Proposals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProposals.map((prop) => (
          <Card
            key={prop.id}
            hoverable
            onClick={() => navigate(`/app/proposals/${prop.id}`)}
            className="p-5 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#71717A] dark:text-[#A1A1AA]">
                  {prop.companyName}
                </span>
                <StatusBadge status={prop.status} size="sm" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9] leading-snug">
                  {prop.title}
                </h3>
                <div className="mt-2 text-xl font-bold text-[#8F7CFF] mono-num">
                  {formatINR(prop.totalAmount)}
                </div>
              </div>

              <div className="text-xs text-[#71717A] dark:text-[#A1A1AA] space-y-1">
                <div className="flex items-center gap-1.5">
                  <span>AI-generated • Human reviewed</span>
                </div>
                {prop.openedCount > 0 && (
                  <div className="flex items-center gap-1.5 text-[#2D9B68] dark:text-[#4ADE80] font-medium">
                    <Eye className="w-3 h-3" />
                    <span>Opened {prop.openedCount} times by client</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E7E7EB] dark:border-[#27272F] flex items-center justify-between text-xs">
              <span className="text-[11px] text-[#8B8B95] dark:text-[#71717A]">
                Valid until: {prop.validUntil}
              </span>
              <Button size="xs" variant="outline" rightIcon={<ArrowRight className="w-3 h-3" />}>
                Open Document
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
