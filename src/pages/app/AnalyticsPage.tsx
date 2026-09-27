import React, { useState } from 'react';
import { analyticsService } from '../../services';
import { Card } from '../../components/ui/Card';
import { MetricCard } from '../../components/common/MetricCard';
import { formatINR } from '../../lib/utils';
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
  Legend,
} from 'recharts';
import {
  TrendingUp,
  FileText,
  Zap,
  Target,
  BarChart3,
  Clock,
  CheckCircle2,
  Users,
} from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'revenue' | 'acquisition' | 'ai'>('revenue');

  const revenueData = analyticsService.getRevenueData();
  const leadSourceData = analyticsService.getLeadSourceData();
  const funnelStages = analyticsService.getFunnelStages();
  const aiMetrics = analyticsService.getAIPrecisionMetrics();

  const chartStroke = '#8F7CFF';
  const gridColor = '#27272F';
  const textColor = '#A1A1AA';

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
              Growth & Intelligence Analytics
            </h1>
            <span className="rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] px-2.5 py-0.5 text-[10px] font-bold text-[#6F5CE7] dark:text-[#C9C1FF]">
              Telemetry Live
            </span>
          </div>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Acquisition efficiency, sales conversion rates, revenue forecasting and AI agent accuracy.
          </p>
        </div>

        {/* View Toggle */}
        <div className="inline-flex rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] p-0.5 text-xs">
          {(['revenue', 'acquisition', 'ai'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveTab(t)}
              className={`rounded px-3 py-1 font-semibold capitalize transition-all ${
                activeTab === t
                  ? 'bg-[#8F7CFF] text-white shadow-subtle'
                  : 'text-[#71717A] dark:text-[#A1A1AA] hover:text-[#0B0B0D]'
              }`}
            >
              {t === 'ai' ? 'AI Performance' : t}
            </button>
          ))}
        </div>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <MetricCard
          label="Closed Revenue"
          value="₹18,40,000"
          changePercentage={24.5}
          sparklineData={[120, 150, 180, 220, 280, 340]}
        />
        <MetricCard
          label="Avg Deal Size"
          value="₹78,500"
          changePercentage={12.8}
          sparklineData={[60, 65, 70, 72, 75, 78]}
        />
        <MetricCard
          label="AI Qualification Accuracy"
          value={`${aiMetrics.accuracyRate}%`}
          changePercentage={4.2}
          sparklineData={[88, 90, 91, 93, 94, 95]}
        />
        <MetricCard
          label="Human Time Saved"
          value={`${aiMetrics.humanTimeSavedHours} hrs`}
          changePercentage={31.0}
          sparklineData={[100, 150, 200, 260, 310, 342]}
        />
      </div>

      {/* TAB 1: REVENUE & FORECASTING */}
      {activeTab === 'revenue' && (
        <div className="space-y-6">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  Monthly Revenue Trajectory vs AI Forecast
                </h3>
                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  Comparison between closed bookings and pipeline forecast model
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold text-[#8F7CFF]">Forecast Accuracy: 96.4%</span>
              </div>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="period" stroke={textColor} fontSize={11} tickLine={false} />
                  <YAxis
                    stroke={textColor}
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `₹${v / 100000}L`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#141417',
                      borderColor: '#27272F',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    formatter={(val: any) => [formatINR(val)]}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Area
                    name="Actual Revenue"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#8F7CFF"
                    strokeWidth={2}
                    fill="rgba(143, 124, 255, 0.2)"
                  />
                  <Area
                    name="AI Forecast"
                    type="monotone"
                    dataKey="forecast"
                    stroke="#2D9B68"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    fill="transparent"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 2: ACQUISITION & FUNNEL */}
      {activeTab === 'acquisition' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-5">
            <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mb-4">
              Funnel Conversion Breakdown
            </h3>
            <div className="space-y-3">
              {funnelStages.map((stage) => (
                <div key={stage.stage} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      {stage.stage}
                    </span>
                    <span className="mono-num text-[#8F7CFF] font-bold">
                      {stage.count.toLocaleString()} ({stage.conversion})
                    </span>
                  </div>
                  <div className="h-2 w-full bg-[#F0F0F4] dark:bg-[#22222A] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#8F7CFF] rounded-full"
                      style={{ width: `${Math.max(5, (stage.count / 2481) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mb-4">
              Lead Source Qualified Rates
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leadSourceData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="source" stroke={textColor} fontSize={10} tickLine={false} />
                  <YAxis stroke={textColor} fontSize={10} tickLine={false} axisLine={false} unit="%" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#141417',
                      borderColor: '#27272F',
                      borderRadius: '8px',
                      fontSize: '11px',
                    }}
                  />
                  <Bar dataKey="qualifiedRate" name="Qualification Rate %" fill="#8F7CFF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 3: AI PERFORMANCE */}
      {activeTab === 'ai' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 space-y-2">
            <div className="flex items-center gap-2 text-[#8F7CFF]">
              <Clock className="w-5 h-5" />
              <span className="text-xs font-bold uppercase">Avg Response Speed</span>
            </div>
            <div className="text-3xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">
              {aiMetrics.avgResponseSpeedSec}s
            </div>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              First automated response to incoming prospects across WhatsApp & Web
            </p>
          </Card>

          <Card className="p-6 space-y-2">
            <div className="flex items-center gap-2 text-[#2D9B68]">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-xs font-bold uppercase">Handoff Success Rate</span>
            </div>
            <div className="text-3xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">
              {aiMetrics.handoffSuccessRate}%
            </div>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              Leads handed off to sales reps that resulted in verified qualified meetings
            </p>
          </Card>

          <Card className="p-6 space-y-2">
            <div className="flex items-center gap-2 text-[#8F7CFF]">
              <FileText className="w-5 h-5" />
              <span className="text-xs font-bold uppercase">Proposals Generated</span>
            </div>
            <div className="text-3xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">
              {aiMetrics.proposalsGenerated}
            </div>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              Fully customized milestone proposals drafted with zero manual copy-pasting
            </p>
          </Card>
        </div>
      )}
    </div>
  );
};
