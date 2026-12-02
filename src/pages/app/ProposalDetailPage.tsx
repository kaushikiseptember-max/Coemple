import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { formatINR } from '../../lib/utils';
import { printDocument, downloadFile } from '../../lib/exportUtils';
import {
  ArrowLeft,
  Send,
  CheckCircle2,
  Download,
  Copy,
  Printer,
  FileText,
  Building2,
  Calendar,
  Layers,
  Wand2,
  Check,
} from 'lucide-react';

export const ProposalDetailPage: React.FC = () => {
  const { proposalId } = useParams<{ proposalId: string }>();
  const navigate = useNavigate();
  const {
    proposals,
    updateProposal,
    sendProposalToClient,
    updateProposalStatus,
    leads,
  } = useAppStore();

  const proposal = proposals.find((p) => p.id === proposalId) || proposals[0];
  const relatedLead = leads.find((l) => l.id === proposal.leadId);

  const [isCopied, setIsCopied] = useState(false);
  const [aiRefining, setAiRefining] = useState<string | null>(null);

  const handleAIRefine = async (action: string) => {
    setAiRefining(action);
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (action === 'persuasive') {
      updateProposal(proposal.id, {
        clientUnderstanding: `${proposal.clientUnderstanding} Designed to capture peak festive season consumer demand and deliver a projected 3.4x ROI within 90 days of rollout.`,
      });
    } else if (action === 'services') {
      updateProposal(proposal.id, {
        scopeOfWork: [
          ...proposal.scopeOfWork,
          'Automated WhatsApp cart abandonment recovery notifications',
        ],
      });
    } else if (action === 'shorten') {
      updateProposal(proposal.id, {
        termsAndConditions: [
          '30-day turnaround upon kickoff confirmation with standard warranty included.',
        ],
      });
    }

    setAiRefining(null);
  };

  const handleSend = () => {
    sendProposalToClient(proposal.id);
  };

  const handleAccept = () => {
    updateProposalStatus(proposal.id, 'accepted');
  };

  const handleCopyLink = () => {
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* 1. TOP HEADER & WORKFLOW CONTROLS */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div className="flex items-center gap-3">
          <Link to="/app/proposals">
            <Button size="xs" variant="ghost" leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}>
              All Proposals
            </Button>
          </Link>
          <div className="h-4 w-px bg-[#E7E7EB] dark:bg-[#27272F]" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
                {proposal.title}
              </h1>
              <StatusBadge status={proposal.status} size="sm" />
            </div>
            <div className="flex items-center gap-2 text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
              <span>Client: <strong>{proposal.companyName}</strong> ({proposal.contactName})</span>
              <span>•</span>
              <span className="font-bold text-[#8F7CFF] mono-num">{formatINR(proposal.totalAmount)}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleCopyLink}
            leftIcon={isCopied ? <Check className="w-3.5 h-3.5 text-[#2D9B68]" /> : <Copy className="w-3.5 h-3.5" />}
          >
            {isCopied ? 'Link Copied' : 'Share Link'}
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={printDocument}
            leftIcon={<Printer className="w-3.5 h-3.5" />}
            title="Open browser print dialog to save as PDF or print"
          >
            Print / Save PDF
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              const scopeText = `# ${proposal.title}\nClient: ${proposal.companyName} (${proposal.contactName})\nTotal Commercial Scope: INR ₹${proposal.totalAmount.toLocaleString('en-IN')}\n\n## Client Understanding\n${proposal.clientUnderstanding}\n\n## Deliverables\n${proposal.scopeOfWork.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n## Terms\n${proposal.termsAndConditions.map((t) => `- ${t}`).join('\n')}`;
              downloadFile(`${proposal.id}-commercial-scope.md`, scopeText, 'text/markdown');
            }}
            leftIcon={<Download className="w-3.5 h-3.5" />}
            title="Download scope as Markdown"
          >
            Export Scope
          </Button>

          {proposal.status !== 'accepted' && (
            <Button
              size="sm"
              variant="outline"
              onClick={handleAccept}
              className="text-[#2D9B68] dark:text-[#4ADE80] border-[#C6EAD7] dark:border-[rgba(45,155,104,0.3)]"
              leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
            >
              Mark Accepted
            </Button>
          )}

          {proposal.status === 'draft' && (
            <Button
              size="sm"
              variant="lavender"
              onClick={handleSend}
              leftIcon={<Send className="w-3.5 h-3.5" />}
            >
              Send to Client
            </Button>
          )}
        </div>
      </div>

      {/* 2. MAIN 2-COLUMN LAYOUT (Document Preview + AI Refinement) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Document-like Paper View (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="p-8 sm:p-12 space-y-8 bg-[#FFFFFF] dark:bg-[#141417] shadow-card border-[#E7E7EB] dark:border-[#27272F]">
            {/* Document Header */}
            <div className="flex items-start justify-between border-b border-[#E7E7EB] dark:border-[#27272F] pb-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F7CFF]">
                  Commercial Scope Proposal
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9] mt-1">
                  {proposal.title}
                </h2>
                <div className="mt-2 text-xs text-[#71717A] dark:text-[#A1A1AA] space-y-0.5">
                  <p>Prepared for: <strong>{proposal.contactName}</strong>, {proposal.companyName}</p>
                  <p>Prepared by: Nova Digital Growth Team</p>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-[#8B8B95] dark:text-[#71717A]">Total Contract Value</div>
                <div className="text-2xl font-bold text-[#8F7CFF] mono-num mt-0.5">
                  {formatINR(proposal.totalAmount)}
                </div>
                <div className="text-[10px] text-[#71717A] dark:text-[#A1A1AA] mt-1">
                  Valid Until: {proposal.validUntil}
                </div>
              </div>
            </div>

            {/* 1. Client Understanding */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
                1. Executive Summary & Business Understanding
              </h3>
              <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#D4D4D8] leading-relaxed">
                {proposal.clientUnderstanding}
              </p>
            </div>

            {/* 2. Scope of Work */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
                2. Scope of Work & Deliverables
              </h3>
              <ul className="space-y-2 text-xs text-[#52525B] dark:text-[#D4D4D8]">
                {proposal.scopeOfWork.map((scope, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#8F7CFF] font-bold">✓</span>
                    <span>{scope}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Deliverables Breakdown */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
                3. Detailed Milestone Schedule
              </h3>
              <div className="space-y-2">
                {proposal.deliverables.map((del) => (
                  <div
                    key={del.id}
                    className="p-3 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F] flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                        {del.title}
                      </div>
                      <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
                        {del.description}
                      </div>
                    </div>
                    <span className="font-semibold text-[#8F7CFF] mono-num shrink-0 ml-4">
                      {del.estimatedDays} Days
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Payment Milestones */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
                4. Payment Schedule (INR)
              </h3>
              <div className="border border-[#E7E7EB] dark:border-[#27272F] rounded-lg overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F7F7F9] dark:bg-[#1A1A1F] text-[#8B8B95] dark:text-[#71717A] uppercase text-[10px]">
                    <tr>
                      <th className="p-3 font-semibold">Milestone Phase</th>
                      <th className="p-3 font-semibold">Target Date</th>
                      <th className="p-3 text-right font-semibold">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E7EB] dark:divide-[#27272F]">
                    {proposal.milestones.map((m) => (
                      <tr key={m.id}>
                        <td className="p-3 font-medium text-[#0B0B0D] dark:text-[#F7F7F9]">
                          {m.title}
                        </td>
                        <td className="p-3 text-[#71717A] dark:text-[#A1A1AA]">
                          {m.dueDate}
                        </td>
                        <td className="p-3 text-right font-bold text-[#8F7CFF] mono-num">
                          {formatINR(m.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 5. Terms & Next Steps */}
            <div className="space-y-3 pt-4 border-t border-[#E7E7EB] dark:border-[#27272F] text-xs text-[#71717A] dark:text-[#A1A1AA]">
              <div>
                <strong>Terms & Conditions:</strong> {proposal.termsAndConditions.join(' ')}
              </div>
              <div>
                <strong>Next Steps:</strong> {proposal.nextSteps.join(' ')}
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: AI Refinement Assistant (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <Card className="p-5 space-y-4 border-l-4 border-l-[#8F7CFF]">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                AI Proposal Refinement
              </h3>
            </div>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] leading-relaxed">
              Use context-aware AI prompts to adjust tone, expand value propositions, or condense terms.
            </p>

            <div className="space-y-2">
              <Button
                size="sm"
                variant="outline"
                isLoading={aiRefining === 'persuasive'}
                onClick={() => handleAIRefine('persuasive')}
                className="w-full justify-start text-xs"
                leftIcon={<Wand2 className="w-3.5 h-3.5 text-[#8F7CFF]" />}
              >
                Make More Persuasive (Highlight ROI)
              </Button>

              <Button
                size="sm"
                variant="outline"
                isLoading={aiRefining === 'services'}
                onClick={() => handleAIRefine('services')}
                className="w-full justify-start text-xs"
                leftIcon={<Layers className="w-3.5 h-3.5 text-[#8F7CFF]" />}
              >
                Add Relevant Add-on Services
              </Button>

              <Button
                size="sm"
                variant="outline"
                isLoading={aiRefining === 'shorten'}
                onClick={() => handleAIRefine('shorten')}
                className="w-full justify-start text-xs"
                leftIcon={<FileText className="w-3.5 h-3.5 text-[#8F7CFF]" />}
              >
                Shorten & Simplify Terms
              </Button>
            </div>
          </Card>

          {/* Telemetry Card */}
          <Card className="p-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
              Proposal Telemetry
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#71717A] dark:text-[#A1A1AA]">Client Views:</span>
                <strong className="mono-num text-[#8F7CFF]">{proposal.openedCount} opens</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717A] dark:text-[#A1A1AA]">Current Status:</span>
                <StatusBadge status={proposal.status} size="sm" />
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717A] dark:text-[#A1A1AA]">AI Generated:</span>
                <span className="text-[#2D9B68] font-semibold">Yes (Verified)</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
