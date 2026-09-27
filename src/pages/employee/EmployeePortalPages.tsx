import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { MetricCard } from '../../components/common/MetricCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ScoreBadge } from '../../components/common/ScoreBadge';
import { formatINR, timeAgo } from '../../lib/utils';
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  FileText,
  TrendingUp,
  Settings,
  CheckCircle2,
  Clock,
  Flame,
  ArrowRight,
  Phone,
  Mail,
  Calendar,
} from 'lucide-react';

export const EmployeeDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { leads, conversations, employees } = useAppStore();

  const currentRep = employees[0]; // Priya Sharma
  const myLeads = leads.filter((l) => l.ownerId === currentRep.id || !l.ownerId);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
              Welcome back, {currentRep.name}
            </h1>
            <span className="rounded-full bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:text-[#4ADE80] px-2.5 py-0.5 text-[10px] font-bold">
              Sales Rep Mode
            </span>
          </div>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            You have <strong>3 high-intent follow-ups</strong> scheduled for today.
          </p>
        </div>

        <Link to="/employee/leads">
          <Button size="sm" variant="lavender" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
            Open My Lead Queue
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <MetricCard label="My Assigned Leads" value={myLeads.length} changePercentage={12.0} sparklineData={[10, 12, 14, 15, 16]} />
        <MetricCard label="My Response Rate" value="94.2%" changePercentage={5.1} sparklineData={[85, 88, 90, 92, 94]} />
        <MetricCard label="Deals Qualified" value={currentRep.qualifiedCount} changePercentage={18.0} sparklineData={[6, 8, 10, 12, 14]} />
        <MetricCard label="Closed Revenue" value={formatINR(currentRep.totalRevenue)} changePercentage={28.5} sparklineData={[100, 150, 180, 210, 240]} />
      </div>

      {/* Urgent Attention Alert */}
      <Card className="p-5 border-l-4 border-l-[#8F7CFF] bg-[#EEEAFE]/30 dark:bg-[rgba(143,124,255,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Flame className="w-5 h-5 text-[#8F7CFF] shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
              Hot Lead Handoff: Rahul Sharma (ABC Retail)
            </h3>
            <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
              Budget ₹60k–₹80k confirmed. Proposal drafted and awaiting your final sign-off.
            </p>
          </div>
        </div>

        <Link to="/app/leads/lead-01">
          <Button size="sm" variant="lavender">
            Review & Send Proposal
          </Button>
        </Link>
      </Card>

      {/* My Queue Table */}
      <Card className="p-5 space-y-3">
        <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
          My Priority Action Queue
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E7E7EB] dark:border-[#27272F] text-[#8B8B95] dark:text-[#71717A] uppercase text-[10px]">
                <th className="pb-2 font-semibold">Lead</th>
                <th className="pb-2 font-semibold">Company</th>
                <th className="pb-2 font-semibold">Score</th>
                <th className="pb-2 font-semibold">Next Action</th>
                <th className="pb-2 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7EB] dark:divide-[#27272F]">
              {myLeads.map((l) => (
                <tr key={l.id} className="hover:bg-[#F0F0F4]/60 dark:hover:bg-[#1A1A1F]/60">
                  <td className="py-2.5 font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{l.name}</td>
                  <td className="py-2.5 text-[#71717A] dark:text-[#A1A1AA]">{l.company.name}</td>
                  <td className="py-2.5 font-bold text-[#8F7CFF] mono-num">{l.score}</td>
                  <td className="py-2.5 text-[#52525B] dark:text-[#A1A1AA]">{l.nextAction}</td>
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

export const EmployeeTasksPage: React.FC = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Follow up with Rahul Sharma (ABC Retail) regarding proposal timeline', done: false, priority: 'High' },
    { id: 2, text: 'Send revised milestone contract to Ananya Roy (UrbanNest)', done: true, priority: 'Medium' },
    { id: 3, text: 'Conduct technical scope review with Manish Gupta (PixelForge)', done: false, priority: 'Medium' },
    { id: 4, text: 'Review daily inbound inquiries from Delhi E-Commerce discovery run', done: false, priority: 'Low' },
  ]);

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
          My Daily Tasks & Follow-ups
        </h1>
        <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
          Track scheduled prospect calls, proposal follow-ups, and daily quota goals.
        </p>
      </div>

      <div className="space-y-2.5">
        {tasks.map((task) => (
          <Card
            key={task.id}
            hoverable
            onClick={() => toggleTask(task.id)}
            className="p-4 flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                className="rounded border-[#E7E7EB] text-[#8F7CFF] focus:ring-[#8F7CFF]"
              />
              <span
                className={`text-xs font-medium ${
                  task.done
                    ? 'line-through text-[#8B8B95] dark:text-[#71717A]'
                    : 'text-[#0B0B0D] dark:text-[#F7F7F9]'
                }`}
              >
                {task.text}
              </span>
            </div>

            <span className="text-[10px] uppercase font-bold text-[#8F7CFF]">
              {task.priority} Priority
            </span>
          </Card>
        ))}
      </div>
    </div>
  );
};

export const EmployeePerformancePage: React.FC = () => {
  const { employees } = useAppStore();
  const rep = employees[0]; // Priya Sharma

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
          My Sales Performance & Metrics
        </h1>
        <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
          Individual conversion velocity, response speed, and closed revenue index.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4 space-y-1">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Productivity Score</span>
          <div className="text-2xl font-bold text-[#8F7CFF] mono-num">{rep.productivityScore}%</div>
        </Card>
        <Card className="p-4 space-y-1">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Conversion Rate</span>
          <div className="text-2xl font-bold text-[#2D9B68] mono-num">35.7%</div>
        </Card>
        <Card className="p-4 space-y-1">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Closed Revenue</span>
          <div className="text-2xl font-bold text-[#8F7CFF] mono-num">{formatINR(rep.totalRevenue)}</div>
        </Card>
        <Card className="p-4 space-y-1">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Avg Response Time</span>
          <div className="text-2xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">14 mins</div>
        </Card>
      </div>

      <Card className="p-6 border-l-4 border-l-[#8F7CFF]">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
          AI Coach Feedback
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#0B0B0D] dark:text-[#F7F7F9] leading-relaxed">
          "{rep.aiInsight} Keep focusing on high-tier retail and e-commerce prospects to maximize closed revenue."
        </p>
      </Card>
    </div>
  );
};
