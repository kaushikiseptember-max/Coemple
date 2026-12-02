import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { Lead, LeadStage } from '../../types';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { Dialog } from '../../components/ui/Dialog';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ScoreBadge } from '../../components/common/ScoreBadge';
import { formatINR, timeAgo } from '../../lib/utils';
import { exportLeadsToCSV } from '../../lib/exportUtils';
import {
  Search,
  ArrowUpDown,
  Plus,
  Compass,
  ArrowRight,
  Download,
  Building2,
  Mail,
  MapPin,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export const LeadsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { leads, updateLeadStage, addManualLead, employees } = useAppStore();

  const initialStageFilter = searchParams.get('stage') || 'all';
  const [activeTab, setActiveTab] = useState<string>(initialStageFilter);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'score' | 'activity' | 'budget'>('score');

  // Add Lead Modal State
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);
  const [newLeadName, setNewLeadName] = useState('');
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newIndustry, setNewIndustry] = useState('Technology');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newLocation, setNewLocation] = useState('Bangalore, KA');
  const [newBudget, setNewBudget] = useState(75000);
  const [newRequirement, setNewRequirement] = useState('');
  const [newOwnerId, setNewOwnerId] = useState(employees[0]?.id || '');

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName.trim() || !newCompanyName.trim()) return;

    const createdId = addManualLead({
      name: newLeadName.trim(),
      companyName: newCompanyName.trim(),
      industry: newIndustry,
      email: newEmail.trim() || `contact@${newCompanyName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
      phone: newPhone.trim() || '+91 98000 00000',
      location: newLocation,
      budget: Number(newBudget) || 50000,
      requirement: newRequirement.trim() || 'Custom software development & automation integration',
      intent: 'high',
      stage: 'discovered',
      ownerId: newOwnerId,
    });

    setIsAddLeadOpen(false);
    // Reset form
    setNewLeadName('');
    setNewCompanyName('');
    setNewRequirement('');
    navigate(`/app/leads/${createdId}`);
  };

  const tabs = [
    { id: 'all', label: 'All Leads', count: leads.length },
    { id: 'hot', label: 'Hot Leads', count: leads.filter((l) => l.score >= 90).length },
    { id: 'discovered', label: 'Uncontacted', count: leads.filter((l) => l.stage === 'discovered').length },
    { id: 'replied', label: 'Needs Follow-up', count: leads.filter((l) => l.stage === 'replied').length },
    { id: 'qualified', label: 'Qualified', count: leads.filter((l) => l.stage === 'qualified').length },
    { id: 'proposal', label: 'Proposal Sent', count: leads.filter((l) => l.stage === 'proposal').length },
    { id: 'won', label: 'Won', count: leads.filter((l) => l.stage === 'won').length },
    { id: 'lost', label: 'Lost', count: leads.filter((l) => l.stage === 'lost').length },
  ];

  const filteredLeads = leads
    .filter((lead) => {
      // Tab filter
      if (activeTab === 'hot') {
        if (lead.score < 90) return false;
      } else if (activeTab !== 'all') {
        if (lead.stage !== activeTab) return false;
      }

      // Search query filter
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        return (
          lead.name.toLowerCase().includes(q) ||
          lead.company.name.toLowerCase().includes(q) ||
          lead.location.toLowerCase().includes(q) ||
          (lead.requirement && lead.requirement.toLowerCase().includes(q))
        );
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'score') return b.score - a.score;
      if (sortBy === 'budget') return (b.budgetMax || 0) - (a.budgetMax || 0);
      return new Date(b.lastActivityAt).getTime() - new Date(a.lastActivityAt).getTime();
    });

  const toggleSelectAll = () => {
    if (selectedLeads.length === filteredLeads.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(filteredLeads.map((l) => l.id));
    }
  };

  const toggleSelectLead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedLeads((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkQualify = () => {
    selectedLeads.forEach((id) => updateLeadStage(id, 'qualified'));
    setSelectedLeads([]);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
              Leads & Opportunity Pipeline
            </h1>
            <span className="rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] px-2.5 py-0.5 text-[10px] font-bold text-[#6F5CE7] dark:text-[#C9C1FF]">
              {leads.length} Active Records
            </span>
          </div>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Track lead scores, buyer intent, sales owner allocation, and proposal stages in real-time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="lavender"
            onClick={() => setIsAddLeadOpen(true)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            Add Lead
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => exportLeadsToCSV(filteredLeads)}
            leftIcon={<Download className="w-3.5 h-3.5" />}
            title="Download CSV export of active leads"
          >
            Export CSV
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => navigate('/app/discovery')}
            leftIcon={<Compass className="w-3.5 h-3.5" />}
          >
            Discovery Engine
          </Button>
        </div>
      </div>

      {/* Saved Views Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Table Controls & Batch Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#71717A] dark:text-[#A1A1AA]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by contact, company, location or requirement..."
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] text-xs text-[#0B0B0D] dark:text-[#F7F7F9] focus-ring"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          {selectedLeads.length > 0 && (
            <div className="flex items-center gap-2 bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] px-3 py-1 rounded-md text-[#6F5CE7] dark:text-[#C9C1FF]">
              <span className="font-semibold">{selectedLeads.length} selected</span>
              <Button size="xs" variant="lavender" onClick={handleBulkQualify}>
                Mark Qualified
              </Button>
            </div>
          )}

          <div className="flex items-center gap-1.5 border border-[#E7E7EB] dark:border-[#27272F] rounded-lg px-2.5 py-1 bg-[#FFFFFF] dark:bg-[#1A1A1F]">
            <ArrowUpDown className="w-3 h-3 text-[#71717A]" />
            <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">Sort:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="bg-transparent text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] focus:outline-hidden"
            >
              <option value="score">Lead Score</option>
              <option value="activity">Recent Activity</option>
              <option value="budget">Opportunity Budget</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mobile Card View (md:hidden) */}
      <div className="md:hidden space-y-3">
        {filteredLeads.length === 0 ? (
          <Card className="p-8 text-center text-xs text-[#71717A] dark:text-[#A1A1AA]">
            No leads match your active view criteria.
          </Card>
        ) : (
          filteredLeads.map((lead) => (
            <Card
              key={lead.id}
              onClick={() => navigate(`/app/leads/${lead.id}`)}
              className="p-4 space-y-3 cursor-pointer hover:border-[#8F7CFF] transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-sm text-[#0B0B0D] dark:text-[#F7F7F9]">{lead.name}</h3>
                  <div className="text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] flex items-center gap-1 mt-0.5">
                    <Building2 className="w-3 h-3 text-[#8F7CFF]" />
                    <span>{lead.company.name}</span>
                  </div>
                </div>
                <ScoreBadge score={lead.score} label={lead.intent} size="sm" />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <StatusBadge stage={lead.stage} size="sm" />
                <span className="font-bold mono-num text-[#8F7CFF]">
                  {lead.budgetFormatted || formatINR(lead.budgetMax || 0)}
                </span>
                <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                  • {timeAgo(lead.lastActivityAt)}
                </span>
              </div>

              {lead.requirement && (
                <p className="text-xs text-[#52525B] dark:text-[#D4D4D8] line-clamp-2 bg-[#F7F7F9] dark:bg-[#101014] p-2 rounded">
                  {lead.requirement}
                </p>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-[#E7E7EB] dark:border-[#27272F] text-xs">
                <span className="text-[11px] text-[#71717A]">
                  Owner: <strong>{lead.ownerName || 'Unassigned'}</strong>
                </span>
                <Button size="xs" variant="ghost" rightIcon={<ArrowRight className="w-3 h-3" />}>
                  Details
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Desktop Main Data Table (hidden on mobile) */}
      <Card className="hidden md:block overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F] text-[#8B8B95] dark:text-[#71717A] uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4 w-8">
                  <input
                    type="checkbox"
                    checked={selectedLeads.length === filteredLeads.length && filteredLeads.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-[#E7E7EB] text-[#8F7CFF] focus:ring-[#8F7CFF]"
                  />
                </th>
                <th className="py-3 pr-3 font-semibold">Lead & Contact</th>
                <th className="py-3 pr-3 font-semibold">Company & Location</th>
                <th className="py-3 pr-3 font-semibold">Lead Score</th>
                <th className="py-3 pr-3 font-semibold">Stage</th>
                <th className="py-3 pr-3 font-semibold">Est. Budget</th>
                <th className="py-3 pr-3 font-semibold">Owner</th>
                <th className="py-3 pr-3 font-semibold">Last Activity</th>
                <th className="py-3 pr-4 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7EB]/60 dark:divide-[#27272F]/60">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    No leads match your active view criteria.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const isSelected = selectedLeads.includes(lead.id);

                  return (
                    <tr
                      key={lead.id}
                      onClick={() => navigate(`/app/leads/${lead.id}`)}
                      className={cn(
                        'hover:bg-[#F0F0F4]/60 dark:hover:bg-[#1A1A1F]/60 cursor-pointer transition-colors',
                        isSelected && 'bg-[#EEEAFE]/30 dark:bg-[rgba(143,124,255,0.08)]'
                      )}
                    >
                      <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => toggleSelectLead(lead.id, e as any)}
                          className="rounded border-[#E7E7EB] text-[#8F7CFF] focus:ring-[#8F7CFF]"
                        />
                      </td>
                      <td className="py-3.5 pr-3">
                        <div className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                          {lead.name}
                        </div>
                        <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                          {lead.contact.email}
                        </div>
                      </td>
                      <td className="py-3.5 pr-3">
                        <div className="font-medium text-[#0B0B0D] dark:text-[#F7F7F9]">
                          {lead.company.name}
                        </div>
                        <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                          {lead.location} • {lead.company.industry}
                        </div>
                      </td>
                      <td className="py-3.5 pr-3">
                        <ScoreBadge score={lead.score} label={lead.intent} size="sm" />
                      </td>
                      <td className="py-3.5 pr-3">
                        <StatusBadge stage={lead.stage} size="sm" />
                      </td>
                      <td className="py-3.5 pr-3 font-semibold mono-num text-[#0B0B0D] dark:text-[#F7F7F9]">
                        {lead.budgetFormatted || formatINR(lead.budgetMax || 0)}
                      </td>
                      <td className="py-3.5 pr-3 text-[#52525B] dark:text-[#A1A1AA]">
                        {lead.ownerName || (
                          <span className="text-[#8B8B95] italic">Unassigned</span>
                        )}
                      </td>
                      <td className="py-3.5 pr-3 text-[#8B8B95] dark:text-[#71717A]">
                        {timeAgo(lead.lastActivityAt)}
                      </td>
                      <td className="py-3.5 pr-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => navigate(`/app/leads/${lead.id}`)}
                          className="hover:border-[#8F7CFF] hover:text-[#6F5CE7]"
                          rightIcon={<ArrowRight className="w-3 h-3" />}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Manual Lead Dialog */}
      {isAddLeadOpen && (
        <Dialog
          isOpen={isAddLeadOpen}
          onClose={() => setIsAddLeadOpen(false)}
          title="Add New Business Lead"
          description="Enter prospect coordinates to automatically generate CRM record and AI conversation thread."
          maxWidth="lg"
        >
          <form onSubmit={handleCreateLead} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Prospect Contact Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Malhotra"
                  value={newLeadName}
                  onChange={(e) => setNewLeadName(e.target.value)}
                  className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Company Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ZenScale Logistics"
                  value={newCompanyName}
                  onChange={(e) => setNewCompanyName(e.target.value)}
                  className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Industry</label>
                <select
                  value={newIndustry}
                  onChange={(e) => setNewIndustry(e.target.value)}
                  className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
                >
                  <option value="Technology">Technology & SaaS</option>
                  <option value="E-Commerce & Retail">E-Commerce & Retail</option>
                  <option value="Logistics & Fleet">Logistics & Fleet</option>
                  <option value="Fintech & Payments">Fintech & Payments</option>
                  <option value="Healthcare & Pharma">Healthcare & Pharma</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Est. Opportunity Budget (INR)</label>
                <input
                  type="number"
                  min={10000}
                  step={5000}
                  value={newBudget}
                  onChange={(e) => setNewBudget(Number(e.target.value))}
                  className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Contact Email</label>
                <input
                  type="email"
                  placeholder="vikram@zenscale.in"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Phone / WhatsApp</label>
                <input
                  type="tel"
                  placeholder="+91 98110 54321"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Location</label>
                <input
                  type="text"
                  placeholder="Mumbai, MH / Delhi NCR"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Assign Owner</label>
                <select
                  value={newOwnerId}
                  onChange={(e) => setNewOwnerId(e.target.value)}
                  className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 focus-ring"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.role})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Identified Business Requirement</label>
              <textarea
                rows={2}
                placeholder="e.g. Migration to multi-vendor checkout and automated WhatsApp order tracking."
                value={newRequirement}
                onChange={(e) => setNewRequirement(e.target.value)}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] p-2.5 focus-ring"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[#E7E7EB] dark:border-[#27272F]">
              <Button type="button" size="sm" variant="outline" onClick={() => setIsAddLeadOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm" variant="lavender" leftIcon={<Plus className="w-3.5 h-3.5" />}>
                Create Lead & Launch AI
              </Button>
            </div>
          </form>
        </Dialog>
      )}
    </div>
  );
};
