import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { dashboardService, analyticsService } from '../../services';
import { DashboardMetric, AIInsight } from '../../types';
import { MetricCard } from '../../components/common/MetricCard';
import { FunnelView } from '../../components/common/FunnelView';
import { AIInsightCard } from '../../components/common/AIInsightCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ScoreBadge } from '../../components/common/ScoreBadge';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatINR, timeAgo } from '../../lib/utils';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
} from 'recharts';
import {
  ArrowRight,
  Compass,
  FileText,
  Users,
  TrendingUp,
  MessageSquare,
  Calendar,
  Layers,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, leads, proposals, aiInsights } = useAppStore();

  const [timeRange, setTimeRange] = useState<'today' | '7d' | '30d' | 'custom'>('30d');
  const [metrics, setMetrics] = useState<DashboardMetric[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      setLoading(true);
      const data = await dashboardService.getKPIMetrics(timeRange);
      setMetrics(data);
      setLoading(false);
    };
    fetchMetrics();
  }, [timeRange, leads, proposals]);

  const revenueChartData = analyticsService.getRevenueData();
  const leadSourceData = analyticsService.getLeadSourceData();
  const funnelStages = analyticsService.getFunnelStages().map((f) => ({
    label: f.stage,
    count: f.count,
    rate: f.conversion,
    stageId: f.stage.toLowerCase(),
  }));

  const chartStroke = '#8F7CFF';
  const chartFill = 'rgba(143, 124, 255, 0.15)';
  const gridColor = '#27272F';
  const textColor = '#A1A1AA';

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* 1. TOP HEADER & DATE FILTER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
              Good morning, {currentUser.name.split(' ')[0]}
            </h1>
            <span className="rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] px-2.5 py-0.5 text-[10px] font-bold text-[#6F5CE7] dark:text-[#C9C1FF]">
              Live Engine
            </span>
          </div>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Here's what is happening across your growth engine.
          </p>
        </div>

        {/* Date Filter Tabs & Quick Action */}
        <div className="flex items-center gap-2.5">
          <div className="inline-flex rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] p-0.5 text-xs">
            {(['today', '7d', '30d', 'custom'] as const).map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => setTimeRange(range)}
                className={`rounded px-2.5 py-1 font-medium capitalize transition-all ${
                  timeRange === range
                    ? 'bg-[#8F7CFF] text-white shadow-subtle'
                    : 'text-[#71717A] dark:text-[#A1A1AA] hover:text-[#0B0B0D]'
                }`}
              >
                {range === '7d' ? '7 days' : range === '30d' ? '30 days' : range}
              </button>
            ))}
          </div>

          <Button
            size="sm"
            variant="lavender"
            onClick={() => navigate('/app/discovery')}
            leftIcon={<Compass className="w-3.5 h-3.5" />}
          >
            Run Discovery
          </Button>
        </div>
      </div>

      {/* 2. KPI ROW */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
        {loading
          ? Array.from({ length: 7 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-full" />
            ))
          : metrics.map((metric, idx) => (
              <MetricCard
                key={idx}
                label={metric.label}
                value={
                  typeof metric.value === 'number'
                    ? new Intl.NumberFormat('en-IN').format(metric.value)
                    : metric.value
                }
                changePercentage={metric.changePercentage}
                sparklineData={metric.sparklineData}
                periodLabel={metric.periodLabel}
              />
            ))}
      </div>

      {/* 3. PIPELINE OVERVIEW FUNNEL */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="space-y-0.5">
            <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
              Growth Pipeline Funnel
            </h3>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              End-to-end opportunity transition velocity from discovery to closed revenue
            </p>
          </div>
          <Link to="/app/leads">
            <Button size="xs" variant="outline" rightIcon={<ArrowRight className="w-3 h-3" />}>
              View CRM Pipeline
            </Button>
          </Link>
        </div>

        <FunnelView
          stages={funnelStages}
          onStageClick={(stageId) => navigate(`/app/leads?stage=${stageId}`)}
        />
      </Card>

      {/* 4. REVENUE & LEAD SOURCE CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Performance Area Chart */}
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                Revenue Performance & Deal Trajectory
              </h3>
              <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                Closed deal volume in INR vs forecasted pipeline
              </p>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-[#8F7CFF] mono-num">
                ₹18,40,000
              </div>
              <div className="text-[10px] text-[#2D9B68] font-semibold">
                +24.5% vs target
              </div>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartStroke} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={chartStroke} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="period" stroke={textColor} fontSize={11} tickLine={false} />
                <YAxis
                  stroke={textColor}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => `₹${val / 100000}L`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#141417',
                    borderColor: '#27272F',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                  formatter={(val: any) => [formatINR(val), 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke={chartStroke}
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#revenueGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Lead Source Performance Bar Chart */}
        <Card className="p-5">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
              Lead Source Channels
            </h3>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              Volume by discovery origin
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={leadSourceData}
                layout="vertical"
                margin={{ top: 5, right: 15, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                <XAxis type="number" stroke={textColor} fontSize={10} tickLine={false} />
                <YAxis
                  type="category"
                  dataKey="source"
                  stroke={textColor}
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  width={85}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#141417',
                    borderColor: '#27272F',
                    borderRadius: '8px',
                    fontSize: '11px',
                  }}
                />
                <Bar dataKey="count" fill="#8F7CFF" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* 5. AI INSIGHTS FEED ("What needs your attention") */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
              What Needs Your Attention (AI Intelligence)
            </h3>
          </div>
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
            3 actionable recommendations generated
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {aiInsights.map((insight) => (
            <AIInsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      </div>

      {/* 6. RECENT ACTIVE LEADS & HOT PROSPECTS */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
              High-Intent Active Prospects
            </h3>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              Verified buyers currently engaged in AI sales outreach
            </p>
          </div>
          <Link to="/app/leads">
            <Button size="xs" variant="outline" rightIcon={<ArrowRight className="w-3 h-3" />}>
              View All Leads ({leads.length})
            </Button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E7E7EB] dark:border-[#27272F] text-[#8B8B95] dark:text-[#71717A] uppercase text-[10px] tracking-wider">
                <th className="pb-2.5 font-semibold">Lead & Company</th>
                <th className="pb-2.5 font-semibold">Score</th>
                <th className="pb-2.5 font-semibold">Stage</th>
                <th className="pb-2.5 font-semibold">Est. Budget</th>
                <th className="pb-2.5 font-semibold">Assigned Owner</th>
                <th className="pb-2.5 font-semibold">Last Activity</th>
                <th className="pb-2.5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7EB]/60 dark:divide-[#27272F]/60">
              {leads.slice(0, 4).map((lead) => (
                <tr
                  key={lead.id}
                  onClick={() => navigate(`/app/leads/${lead.id}`)}
                  className="hover:bg-[#F0F0F4]/60 dark:hover:bg-[#1A1A1F]/60 cursor-pointer transition-colors"
                >
                  <td className="py-3 pr-3">
                    <div className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      {lead.name}
                    </div>
                    <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                      {lead.company.name} • {lead.location}
                    </div>
                  </td>
                  <td className="py-3 pr-3">
                    <ScoreBadge score={lead.score} label={lead.intent} size="sm" />
                  </td>
                  <td className="py-3 pr-3">
                    <StatusBadge stage={lead.stage} size="sm" />
                  </td>
                  <td className="py-3 pr-3 font-semibold mono-num text-[#0B0B0D] dark:text-[#F7F7F9]">
                    {lead.budgetFormatted || formatINR(lead.budgetMax || 0)}
                  </td>
                  <td className="py-3 pr-3 text-[#52525B] dark:text-[#A1A1AA]">
                    {lead.ownerName || 'Unassigned'}
                  </td>
                  <td className="py-3 pr-3 text-[#8B8B95] dark:text-[#71717A]">
                    {timeAgo(lead.lastActivityAt)}
                  </td>
                  <td className="py-3 text-right">
                    <Button
                      size="xs"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/app/leads/${lead.id}`);
                      }}
                      className="hover:border-[#8F7CFF]"
                    >
                      Open Lead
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
