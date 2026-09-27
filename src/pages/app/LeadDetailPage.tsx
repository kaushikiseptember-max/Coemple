import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ScoreBadge } from '../../components/common/ScoreBadge';
import { ActivityTimeline } from '../../components/common/ActivityTimeline';
import { Dialog } from '../../components/ui/Dialog';
import { formatINR, timeAgo } from '../../lib/utils';
import {
  User,
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  Calendar,
  MessageSquare,
  FileText,
  UserCheck,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowLeft,
  Share2,
} from 'lucide-react';

export const LeadDetailPage: React.FC = () => {
  const { leadId } = useParams<{ leadId: string }>();
  const navigate = useNavigate();
  const {
    leads,
    employees,
    updateLeadStage,
    assignLead,
    conversations,
    proposals,
    createProposalForLead,
  } = useAppStore();

  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('emp-01');

  const lead = leads.find((l) => l.id === leadId) || leads[0];
  const conversation = conversations.find((c) => c.leadId === lead.id);
  const proposal = proposals.find((p) => p.leadId === lead.id);

  const handleAssign = () => {
    assignLead(lead.id, selectedEmployeeId);
    setIsAssignModalOpen(false);
  };

  const handleGenerateProposal = () => {
    if (proposal) {
      navigate(`/app/proposals/${proposal.id}`);
    } else {
      const newProp = createProposalForLead(lead.id, {
        title: `Custom E-Commerce Storefront & Payment Integration for ${lead.company.name}`,
        totalAmount: lead.budgetMax || 75000,
      });
      navigate(`/app/proposals/${newProp.id}`);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* 1. TOP BREADCRUMB & ACTION BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div className="flex items-center gap-3">
          <Link to="/app/leads">
            <Button size="xs" variant="ghost" leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}>
              Back to Leads
            </Button>
          </Link>
          <div className="h-4 w-px bg-[#E7E7EB] dark:bg-[#27272F]" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
                {lead.name}
              </h1>
              <span className="text-[#71717A] dark:text-[#A1A1AA] font-normal">at</span>
              <span className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                {lead.company.name}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
              <MapPin className="w-3 h-3 text-[#8F7CFF]" />
              <span>{lead.location}</span>
              <span>•</span>
              <span>{lead.company.industry}</span>
              <span>•</span>
              <span className="font-semibold text-[#8F7CFF]">{lead.budgetFormatted || formatINR(lead.budgetMax || 0)}</span>
            </div>
          </div>
        </div>

        {/* Lead Badges & Quick Action Triggers */}
        <div className="flex flex-wrap items-center gap-2">
          <ScoreBadge score={lead.score} label="Score" size="md" />
          <StatusBadge stage={lead.stage} size="md" />

          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsAssignModalOpen(true)}
            leftIcon={<UserCheck className="w-3.5 h-3.5" />}
          >
            {lead.ownerName ? `Assigned: ${lead.ownerName.split(' ')[0]}` : 'Assign Lead'}
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => navigate(conversation ? `/app/conversations/${conversation.id}` : '/app/conversations')}
            leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
          >
            Conversation
          </Button>

          <Button
            size="sm"
            variant="lavender"
            onClick={handleGenerateProposal}
            leftIcon={<FileText className="w-3.5 h-3.5" />}
          >
            {proposal ? 'Open Proposal' : 'Generate Proposal'}
          </Button>
        </div>
      </div>

      {/* 2. MAIN GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: AI Summary, Company & Activity */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI LEAD SUMMARY CARD (Core signature component) */}
          <Card className="p-5 border-l-4 border-l-[#8F7CFF] bg-[#FFFFFF] dark:bg-[#141417] shadow-card">
            <div className="flex items-center justify-between pb-3 border-b border-[#E7E7EB] dark:border-[#27272F]">
              <div className="flex items-center gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    AI Intelligence Summary
                  </h3>
                  <p className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                    Extracted from discovery signals & automated conversation history
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Confidence:</span>
                <span className="text-xs font-bold text-[#2D9B68] dark:text-[#4ADE80] mono-num">
                  {lead.confidenceScore}%
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
                  Core Need
                </span>
                <p className="font-medium text-[#0B0B0D] dark:text-[#F7F7F9]">
                  {lead.requirement || 'E-commerce website with payment integration & mobile-first checkout.'}
                </p>
              </div>

              <div className="rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
                  Verified Budget
                </span>
                <p className="font-bold text-[#8F7CFF] mono-num">
                  {lead.budgetFormatted || '₹60,000–₹80,000'}
                </p>
              </div>

              <div className="rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
                  Target Timeline
                </span>
                <p className="font-medium text-[#0B0B0D] dark:text-[#F7F7F9]">
                  Within 30 days (pre-Diwali festive rush)
                </p>
              </div>

              <div className="rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] p-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
                  Decision Authority
                </span>
                <p className="font-medium text-[#0B0B0D] dark:text-[#F7F7F9]">
                  Decision maker involved ({lead.contact.name} - {lead.contact.role})
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E7E7EB] dark:border-[#27272F] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <span className="font-semibold text-[#8F7CFF]">Recommended Action:</span>
                <span>{lead.nextAction || 'Schedule a human follow-up & dispatch tailored proposal.'}</span>
              </div>

              <Button
                size="xs"
                variant="lavender"
                onClick={handleGenerateProposal}
              >
                Execute Action
              </Button>
            </div>
          </Card>

          {/* Activity Timeline */}
          <Card className="p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
              Opportunity & Activity Timeline
            </h3>
            <ActivityTimeline activities={lead.timeline} />
          </Card>
        </div>

        {/* Right Col: Contact Profile, Company & Stage Controls */}
        <div className="space-y-6">
          {/* Stage Controls */}
          <Card className="p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
              Update Pipeline Stage
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <Button
                size="xs"
                variant={lead.stage === 'qualified' ? 'lavender' : 'outline'}
                onClick={() => updateLeadStage(lead.id, 'qualified')}
              >
                Qualified
              </Button>
              <Button
                size="xs"
                variant={lead.stage === 'proposal' ? 'lavender' : 'outline'}
                onClick={() => updateLeadStage(lead.id, 'proposal')}
              >
                Proposal Sent
              </Button>
              <Button
                size="xs"
                variant={lead.stage === 'won' ? 'secondary' : 'outline'}
                onClick={() => updateLeadStage(lead.id, 'won')}
                className="text-[#2D9B68] dark:text-[#4ADE80]"
              >
                Mark Won
              </Button>
              <Button
                size="xs"
                variant={lead.stage === 'lost' ? 'secondary' : 'outline'}
                onClick={() => updateLeadStage(lead.id, 'lost')}
                className="text-[#D94B5B]"
              >
                Mark Lost
              </Button>
            </div>
          </Card>

          {/* Contact Details */}
          <Card className="p-5 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
              Primary Contact
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-[#8F7CFF]" />
                <span className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  {lead.contact.name}
                </span>
              </div>
              <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] pl-5.5">
                {lead.contact.role}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Mail className="w-3.5 h-3.5 text-[#71717A]" />
                <a href={`mailto:${lead.contact.email}`} className="text-[#8F7CFF] hover:underline">
                  {lead.contact.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#71717A]" />
                <span className="text-[#52525B] dark:text-[#A1A1AA] mono-num">
                  {lead.contact.phone}
                </span>
              </div>
            </div>
          </Card>

          {/* Company Details */}
          <Card className="p-5 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
              Company Details
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 text-[#8F7CFF]" />
                <span className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  {lead.company.name}
                </span>
              </div>
              <p className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] leading-relaxed">
                {lead.company.description}
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px]">
                <Globe className="w-3.5 h-3.5 text-[#71717A]" />
                <a
                  href={lead.company.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#8F7CFF] hover:underline truncate"
                >
                  {lead.company.website}
                </a>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Assign Modal */}
      <Dialog
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        title="Assign Lead to Sales Representative"
        description="Select team member to take ownership of outreach and proposal negotiation."
      >
        <div className="space-y-4">
          <div className="space-y-2">
            {employees.map((emp) => (
              <label
                key={emp.id}
                className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedEmployeeId === emp.id
                    ? 'border-[#8F7CFF] bg-[#EEEAFE]/50 dark:bg-[rgba(143,124,255,0.12)]'
                    : 'border-[#E7E7EB] dark:border-[#27272F]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="employee"
                    value={emp.id}
                    checked={selectedEmployeeId === emp.id}
                    onChange={() => setSelectedEmployeeId(emp.id)}
                    className="text-[#8F7CFF] focus:ring-[#8F7CFF]"
                  />
                  <div>
                    <div className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      {emp.name}
                    </div>
                    <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                      {emp.role} • {emp.assignedLeadsCount} active leads
                    </div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#8F7CFF] mono-num">
                  {emp.productivityScore}% prod.
                </span>
              </label>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#E7E7EB] dark:border-[#27272F]">
            <Button size="sm" variant="outline" onClick={() => setIsAssignModalOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="lavender" onClick={handleAssign}>
              Confirm Assignment
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
