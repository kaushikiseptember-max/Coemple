import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { Employee } from '../../types';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Dialog } from '../../components/ui/Dialog';
import { formatINR } from '../../lib/utils';
import {
  UserCheck,
  TrendingUp,
  Shield,
  ArrowRight,
  ArrowLeft,
  Sliders,
  UserPlus,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export const EmployeesPage: React.FC = () => {
  const navigate = useNavigate();
  const { employees, reassignEmployeeWorkload } = useAppStore();

  const [isRebalanceOpen, setIsRebalanceOpen] = useState(false);
  const [fromEmpId, setFromEmpId] = useState('emp-02');
  const [toEmpId, setToEmpId] = useState('emp-04');
  const [reassignCount, setReassignCount] = useState(15);

  const handleRebalance = () => {
    reassignEmployeeWorkload(fromEmpId, toEmpId, reassignCount);
    setIsRebalanceOpen(false);
  };

  const totalTeamRevenue = employees.reduce((acc, e) => acc + e.totalRevenue, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
              Workforce Intelligence & Productivity Hub
            </h1>
            <span className="rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] px-2.5 py-0.5 text-[10px] font-bold text-[#6F5CE7] dark:text-[#C9C1FF]">
              {employees.length} Team Members
            </span>
          </div>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Monitor sales rep conversion ratios, identify productivity patterns, and balance active prospect workloads.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsRebalanceOpen(true)}
            leftIcon={<Sliders className="w-3.5 h-3.5" />}
          >
            Rebalance Workload
          </Button>

          <Link to="/app/recruitment">
            <Button size="sm" variant="lavender" leftIcon={<UserPlus className="w-3.5 h-3.5" />}>
              Recruitment Intelligence
            </Button>
          </Link>
        </div>
      </div>

      {/* Team Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 space-y-1">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Team Closed Revenue</span>
          <div className="text-2xl font-bold text-[#8F7CFF] mono-num">
            {formatINR(totalTeamRevenue)}
          </div>
          <span className="text-[11px] text-[#2D9B68] font-semibold">+18.2% this cycle</span>
        </Card>

        <Card className="p-4 space-y-1">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Average Productivity Score</span>
          <div className="text-2xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">
            87.2%
          </div>
          <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">Across all active sales reps</span>
        </Card>

        <Card className="p-4 space-y-1">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Active Leads in Queues</span>
          <div className="text-2xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">
            {employees.reduce((acc, e) => acc + e.assignedLeadsCount, 0)}
          </div>
          <span className="text-[11px] text-[#D99727] font-semibold">1 member with heavy load</span>
        </Card>
      </div>

      {/* Employee List Grid/Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F] text-[#8B8B95] dark:text-[#71717A] uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4 font-semibold">Employee</th>
                <th className="py-3 pr-3 font-semibold">Role & Dept</th>
                <th className="py-3 pr-3 font-semibold">Assigned Leads</th>
                <th className="py-3 pr-3 font-semibold">Replies</th>
                <th className="py-3 pr-3 font-semibold">Qualified</th>
                <th className="py-3 pr-3 font-semibold">Closed Revenue</th>
                <th className="py-3 pr-3 font-semibold">Productivity</th>
                <th className="py-3 pr-3 font-semibold">Workload</th>
                <th className="py-3 pr-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7EB]/60 dark:divide-[#27272F]/60">
              {employees.map((emp) => (
                <tr
                  key={emp.id}
                  onClick={() => navigate(`/app/employees/${emp.id}`)}
                  className="hover:bg-[#F0F0F4]/60 dark:hover:bg-[#1A1A1F]/60 cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-4 font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    <div className="flex items-center gap-3">
                      <img
                        src={emp.avatar}
                        alt={emp.name}
                        className="h-8 w-8 rounded-full object-cover border border-[#E7E7EB] dark:border-[#27272F]"
                      />
                      <div>
                        <div>{emp.name}</div>
                        <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] font-normal">{emp.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 pr-3 text-[#52525B] dark:text-[#A1A1AA]">
                    <div>{emp.role}</div>
                    <span className="text-[10px] uppercase font-semibold text-[#8F7CFF]">{emp.department}</span>
                  </td>
                  <td className="py-3.5 pr-3 font-semibold mono-num text-[#0B0B0D] dark:text-[#F7F7F9]">
                    {emp.assignedLeadsCount} leads
                  </td>
                  <td className="py-3.5 pr-3 mono-num text-[#52525B] dark:text-[#A1A1AA]">
                    {emp.repliesCount}
                  </td>
                  <td className="py-3.5 pr-3 mono-num text-[#52525B] dark:text-[#A1A1AA]">
                    {emp.qualifiedCount}
                  </td>
                  <td className="py-3.5 pr-3 font-bold text-[#8F7CFF] mono-num">
                    {formatINR(emp.totalRevenue)}
                  </td>
                  <td className="py-3.5 pr-3">
                    <span className="rounded bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] text-[#6F5CE7] dark:text-[#C9C1FF] px-2 py-0.5 text-xs font-bold mono-num">
                      {emp.productivityScore}%
                    </span>
                  </td>
                  <td className="py-3.5 pr-3">
                    <span
                      className={cn(
                        'rounded px-2 py-0.5 text-[10px] font-semibold uppercase',
                        emp.workloadStatus === 'heavy'
                          ? 'bg-[#FEF7EB] text-[#A66E14] dark:bg-[rgba(217,151,39,0.15)] dark:text-[#FBBF24]'
                          : emp.workloadStatus === 'underloaded'
                          ? 'bg-[#F0F0F4] text-[#71717A] dark:bg-[#22222A] dark:text-[#A1A1AA]'
                          : 'bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:text-[#4ADE80]'
                      )}
                    >
                      {emp.workloadStatus}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <Button
                      size="xs"
                      variant="outline"
                      onClick={() => navigate(`/app/employees/${emp.id}`)}
                      rightIcon={<ArrowRight className="w-3 h-3" />}
                    >
                      Deep Dive
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Workload Rebalancer Dialog */}
      <Dialog
        isOpen={isRebalanceOpen}
        onClose={() => setIsRebalanceOpen(false)}
        title="Rebalance Team Lead Workload"
        description="Shift active uncontacted leads between representatives to avoid bottleneck delays."
      >
        <div className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Shift Leads From</label>
            <select
              value={fromEmpId}
              onChange={(e) => setFromEmpId(e.target.value)}
              className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs"
            >
              {employees.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name} ({e.assignedLeadsCount} active leads - {e.workloadStatus})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Shift Leads To</label>
            <select
              value={toEmpId}
              onChange={(e) => setToEmpId(e.target.value)}
              className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs"
            >
              {employees.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name} ({e.assignedLeadsCount} active leads - {e.workloadStatus})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
              Number of Leads to Transfer: {reassignCount}
            </label>
            <input
              type="range"
              min="5"
              max="30"
              value={reassignCount}
              onChange={(e) => setReassignCount(Number(e.target.value))}
              className="w-full accent-[#8F7CFF]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-[#E7E7EB] dark:border-[#27272F]">
            <Button size="sm" variant="outline" onClick={() => setIsRebalanceOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="lavender" onClick={handleRebalance}>
              Execute Workload Rebalance
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export const EmployeeDetailPage: React.FC = () => {
  const { employeeId } = useParams<{ employeeId: string }>();
  const navigate = useNavigate();
  const { employees, leads } = useAppStore();

  const employee = employees.find((e) => e.id === employeeId) || employees[0];
  const assignedLeads = leads.filter((l) => l.ownerId === employee.id);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div className="flex items-center gap-3">
          <Link to="/app/employees">
            <Button size="xs" variant="ghost" leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}>
              All Team
            </Button>
          </Link>
          <div className="h-4 w-px bg-[#E7E7EB] dark:bg-[#27272F]" />
          <div className="flex items-center gap-3">
            <img
              src={employee.avatar}
              alt={employee.name}
              className="h-10 w-10 rounded-full object-cover border border-[#E7E7EB] dark:border-[#27272F]"
            />
            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
                {employee.name}
              </h1>
              <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                {employee.role} • {employee.email}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] text-[#6F5CE7] dark:text-[#C9C1FF] px-2.5 py-1 text-xs font-bold mono-num">
            {employee.productivityScore}% Productivity Score
          </span>
        </div>
      </div>

      {/* AI Productivity Insight Card */}
      <Card className="p-5 border-l-4 border-l-[#8F7CFF] bg-[#FFFFFF] dark:bg-[#141417]">
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
            AI Performance Diagnostic
          </h3>
        </div>
        <p className="mt-2 text-xs sm:text-sm text-[#0B0B0D] dark:text-[#F7F7F9] font-medium leading-relaxed">
          "{employee.aiInsight}"
        </p>
      </Card>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4 space-y-1">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Assigned Pipeline</span>
          <div className="text-2xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">
            {employee.assignedLeadsCount}
          </div>
        </Card>
        <Card className="p-4 space-y-1">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Qualified Deals</span>
          <div className="text-2xl font-bold text-[#8F7CFF] mono-num">
            {employee.qualifiedCount}
          </div>
        </Card>
        <Card className="p-4 space-y-1">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Deals Converted (Won)</span>
          <div className="text-2xl font-bold text-[#2D9B68] mono-num">
            {employee.conversionsCount}
          </div>
        </Card>
        <Card className="p-4 space-y-1">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Closed Revenue</span>
          <div className="text-2xl font-bold text-[#8F7CFF] mono-num">
            {formatINR(employee.totalRevenue)}
          </div>
        </Card>
      </div>

      {/* Assigned Leads Table */}
      <Card className="p-5 space-y-3">
        <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
          Active Assigned Leads for {employee.name}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E7E7EB] dark:border-[#27272F] text-[#8B8B95] dark:text-[#71717A] uppercase text-[10px]">
                <th className="pb-2 font-semibold">Lead</th>
                <th className="pb-2 font-semibold">Company</th>
                <th className="pb-2 font-semibold">Score</th>
                <th className="pb-2 font-semibold">Stage</th>
                <th className="pb-2 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7EB] dark:divide-[#27272F]">
              {assignedLeads.map((l) => (
                <tr key={l.id} className="hover:bg-[#F0F0F4]/60 dark:hover:bg-[#1A1A1F]/60">
                  <td className="py-2.5 font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{l.name}</td>
                  <td className="py-2.5 text-[#71717A] dark:text-[#A1A1AA]">{l.company.name}</td>
                  <td className="py-2.5 font-bold text-[#8F7CFF] mono-num">{l.score}</td>
                  <td className="py-2.5 uppercase font-semibold text-[10px]">{l.stage}</td>
                  <td className="py-2.5 text-right">
                    <Button size="xs" variant="outline" onClick={() => navigate(`/app/leads/${l.id}`)}>
                      Open
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
