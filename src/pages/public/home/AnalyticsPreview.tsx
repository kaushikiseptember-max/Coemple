import React from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { FadeIn, HomeSection } from './shared';
import { AnimatedNumber } from './AnimatedNumber';

const METRICS = [
  { label: 'Leads', value: 2481 },
  { label: 'Replies', value: 486 },
  { label: 'Qualified', value: 221 },
  { label: 'Proposals', value: 137 },
  { label: 'Conversions', value: 42 },
];

const CONVERSION = [
  { name: 'W1', value: 18 },
  { name: 'W2', value: 24 },
  { name: 'W3', value: 21 },
  { name: 'W4', value: 32 },
  { name: 'W5', value: 29 },
  { name: 'W6', value: 42 },
];

const PIPELINE = [
  { name: 'Discovered', value: 86 },
  { name: 'Contacted', value: 64 },
  { name: 'Qualified', value: 41 },
  { name: 'Proposal', value: 28 },
  { name: 'Won', value: 12 },
];

const SOURCES = [
  { name: 'Search', value: 38 },
  { name: 'Referral', value: 24 },
  { name: 'Inbound', value: 21 },
  { name: 'Partner', value: 17 },
];

const tooltipStyle = {
  backgroundColor: '#141417',
  borderColor: '#27272F',
  color: '#F7F7F9',
  fontSize: 12,
};

export const AnalyticsPreview: React.FC = () => {
  return (
    <HomeSection id="analytics" className="py-20 sm:py-28">
      <FadeIn className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">Analytics</p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F7F9]">
            See what is actually producing results.
          </h2>
        </div>
        <span className="self-start rounded border border-[#27272F] px-2 py-1 text-[10px] font-semibold tracking-wide text-[#71717A]">
          DEMO DATA
        </span>
      </FadeIn>

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 mb-5">
        {METRICS.map((metric) => (
          <div key={metric.label} className="rounded-xl border border-[#27272F] bg-[#141417] px-4 py-3">
            <div className="text-xl font-semibold text-[#F7F7F9]">
              <AnimatedNumber target={metric.value} />
            </div>
            <div className="text-[11px] text-[#71717A] mt-1">{metric.label}</div>
          </div>
        ))}
        <div className="rounded-xl border border-[#27272F] bg-[#141417] px-4 py-3">
          <div className="text-xl font-semibold text-[#C9C1FF]">₹18.4L</div>
          <div className="text-[11px] text-[#71717A] mt-1">Revenue</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChartCard title="Conversion">
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={CONVERSION}>
              <CartesianGrid stroke="#27272F" vertical={false} />
              <XAxis dataKey="name" stroke="#71717A" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="value" stroke="#8F7CFF" fill="rgba(143,124,255,0.16)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Pipeline">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={PIPELINE}>
              <CartesianGrid stroke="#27272F" vertical={false} />
              <XAxis dataKey="name" stroke="#71717A" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="value" fill="#8F7CFF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Lead source">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={SOURCES} layout="vertical">
              <CartesianGrid stroke="#27272F" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" stroke="#71717A" fontSize={10} width={64} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="value" fill="#6F5CE7" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </HomeSection>
  );
};

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#27272F] bg-[#141417] p-4 min-h-[240px]">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#71717A] mb-3">{title}</p>
      {children}
    </div>
  );
}
