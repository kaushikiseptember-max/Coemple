import React, { useState } from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Dialog } from '../../components/ui/Dialog';
import { formatINR } from '../../lib/utils';
import { downloadInvoiceDoc } from '../../lib/exportUtils';
import {
  Coins,
  CreditCard,
  Plus,
  Zap,
  Download,
  Sparkles,
} from 'lucide-react';

export const CreditsPage: React.FC = () => {
  const { creditBalance, topUpCredits } = useAppStore();
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);
  const [selectedPack, setSelectedPack] = useState(1000);

  const handleTopUp = () => {
    topUpCredits(selectedPack);
    setIsTopUpOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
              Credit Allocation & Real-Time Usage
            </h1>
            <span className="rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] px-2.5 py-0.5 text-[10px] font-bold text-[#6F5CE7] dark:text-[#C9C1FF]">
              Reset in 26 Days
            </span>
          </div>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Track automated discovery runs, conversational tokens, and proposal generation consumption.
          </p>
        </div>

        <Button
          size="sm"
          variant="lavender"
          onClick={() => setIsTopUpOpen(true)}
          leftIcon={<Plus className="w-3.5 h-3.5" />}
        >
          Top Up Credits
        </Button>
      </div>

      {/* Main Usage Meter Card */}
      <Card className="p-6 sm:p-8 space-y-6 border-l-4 border-l-[#8F7CFF]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
              Monthly Cycle Allowance
            </span>
            <div className="mt-1 text-3xl sm:text-4xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">
              {creditBalance.monthlyUsed.toLocaleString()} <span className="text-lg text-[#71717A] dark:text-[#A1A1AA] font-normal">/ {creditBalance.monthlyTotal.toLocaleString()}</span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Current Consumption</span>
            <div className="text-2xl font-bold text-[#8F7CFF] mono-num">
              {creditBalance.percentage}%
            </div>
            <div className="text-[11px] text-[#2D9B68] font-semibold">
              {creditBalance.remaining.toLocaleString()} credits remaining
            </div>
          </div>
        </div>

        {/* Big Progress Bar */}
        <div className="h-3 w-full bg-[#F0F0F4] dark:bg-[#22222A] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#8F7CFF] rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, creditBalance.percentage)}%` }}
          />
        </div>
      </Card>

      {/* Category Breakdown Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
          Category Usage Breakdown
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {creditBalance.categories.map((cat, idx) => (
            <Card key={idx} className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  {cat.category}
                </span>
                <span className="text-[11px] text-[#8F7CFF] font-semibold mono-num">
                  {cat.used.toLocaleString()} used
                </span>
              </div>

              <div className="h-1.5 w-full bg-[#F0F0F4] dark:bg-[#22222A] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#8F7CFF] rounded-full"
                  style={{ width: `${Math.min(100, (cat.used / cat.total) * 100)}%` }}
                />
              </div>

              <div className="flex justify-between text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                <span>Allocated: {cat.total.toLocaleString()}</span>
                <span>{cat.unit}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Top-up Dialog */}
      <Dialog
        isOpen={isTopUpOpen}
        onClose={() => setIsTopUpOpen(false)}
        title="Top Up Credit Balance"
        description="Select an instant credit pack. Credits are applied immediately to your workspace."
      >
        <div className="space-y-4 text-xs">
          <div className="space-y-2">
            {[
              { amount: 1000, price: '₹200', desc: '1,000 Discovery & AI actions' },
              { amount: 2500, price: '₹450', desc: '2,500 Discovery & AI actions (Save 10%)' },
              { amount: 5000, price: '₹800', desc: '5,000 Discovery & AI actions (Save 20%)' },
            ].map((pack) => (
              <label
                key={pack.amount}
                className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer ${
                  selectedPack === pack.amount
                    ? 'border-[#8F7CFF] bg-[#EEEAFE]/50 dark:bg-[rgba(143,124,255,0.12)]'
                    : 'border-[#E7E7EB] dark:border-[#27272F]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="creditPack"
                    checked={selectedPack === pack.amount}
                    onChange={() => setSelectedPack(pack.amount)}
                    className="text-[#8F7CFF] focus:ring-[#8F7CFF]"
                  />
                  <div>
                    <div className="font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      +{pack.amount.toLocaleString()} Credits
                    </div>
                    <div className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                      {pack.desc}
                    </div>
                  </div>
                </div>
                <span className="text-sm font-bold text-[#8F7CFF] mono-num">{pack.price}</span>
              </label>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E7E7EB] dark:border-[#27272F]">
            <Button size="sm" variant="outline" onClick={() => setIsTopUpOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="lavender" onClick={handleTopUp}>
              Confirm Top-Up
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export const BillingPage: React.FC = () => {
  const { subscription, updateSubscription } = useAppStore();
  const [selectedCycle, setSelectedCycle] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const basePlans = [
    { id: 'starter', name: 'Starter', price: 499, credits: 2500, employees: 2 },
    { id: 'growth', name: 'Growth', price: 999, credits: 5000, employees: 5 },
    { id: 'business', name: 'Business', price: 1999, credits: 10000, employees: 10 },
    { id: 'custom', name: 'Custom Enterprise', price: 4999, credits: 25000, employees: 50 },
  ];

  const getCycleMultiplier = () => {
    if (selectedCycle === 'yearly') return 0.8;
    if (selectedCycle === 'quarterly') return 0.9;
    return 1.0;
  };

  const handleSelectPlan = (planId: any) => {
    updateSubscription(planId, selectedCycle);
    setSuccessMsg(`Workspace tier updated to ${planId.toUpperCase()} on ${selectedCycle} billing.`);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
            Subscription Plans & Invoices
          </h1>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Manage current SaaS tier, active team seat allowances and payment history.
          </p>
        </div>

        {/* Cycle Toggle Tabs */}
        <div className="flex items-center gap-1 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F] p-1 text-xs">
          <button
            type="button"
            onClick={() => setSelectedCycle('monthly')}
            className={`px-3 py-1 font-semibold rounded-md transition-all ${
              selectedCycle === 'monthly'
                ? 'bg-[#8F7CFF] text-white shadow-xs'
                : 'text-[#71717A] dark:text-[#A1A1AA]'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setSelectedCycle('quarterly')}
            className={`px-3 py-1 font-semibold rounded-md transition-all ${
              selectedCycle === 'quarterly'
                ? 'bg-[#8F7CFF] text-white shadow-xs'
                : 'text-[#71717A] dark:text-[#A1A1AA]'
            }`}
          >
            Quarterly (-10%)
          </button>
          <button
            type="button"
            onClick={() => setSelectedCycle('yearly')}
            className={`px-3 py-1 font-semibold rounded-md transition-all ${
              selectedCycle === 'yearly'
                ? 'bg-[#8F7CFF] text-white shadow-xs'
                : 'text-[#71717A] dark:text-[#A1A1AA]'
            }`}
          >
            Yearly (-20%)
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-3.5 rounded-lg bg-[#EBF7F0] border border-[#C6EAD7] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:border-[rgba(45,155,104,0.3)] dark:text-[#4ADE80] text-xs font-semibold animate-in fade-in">
          ✓ {successMsg}
        </div>
      )}

      {/* Current Active Plan Card */}
      <Card className="p-6 border-l-4 border-l-[#8F7CFF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8F7CFF]">
              Current Active Plan
            </span>
            <span className="rounded bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:text-[#4ADE80] px-2 py-0.2 text-[10px] font-semibold">
              Auto-Renews
            </span>
          </div>
          <h2 className="text-xl font-bold text-[#0B0B0D] dark:text-[#F7F7F9] mt-1">
            {subscription.planName}
          </h2>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
            Next renewal date: <strong>{subscription.nextRenewal}</strong> • {subscription.billingCycle} billing
          </p>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold text-[#8F7CFF] mono-num">
            {formatINR(subscription.priceINR)} <span className="text-xs text-[#71717A] font-normal">/ month</span>
          </div>
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
            {subscription.creditLimit.toLocaleString()} credits • {subscription.employeeLimit} team seats
          </span>
        </div>
      </Card>

      {/* Plans Switcher */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
          Available Plans
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {basePlans.map((p) => {
            const isCurrent = subscription.planId === p.id;
            const effectivePrice = Math.round(p.price * getCycleMultiplier());

            return (
              <Card
                key={p.id}
                className={`p-5 flex flex-col justify-between space-y-4 ${
                  isCurrent ? 'border-[#8F7CFF] ring-2 ring-[#8F7CFF]/30' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-[#0B0B0D] dark:text-[#F7F7F9]">{p.name}</h4>
                    {isCurrent && (
                      <span className="text-[10px] font-bold text-[#8F7CFF] uppercase">Active</span>
                    )}
                  </div>
                  <div className="text-xl font-bold text-[#8F7CFF] mono-num mt-2">
                    {formatINR(effectivePrice)} <span className="text-xs text-[#71717A] font-normal">/ mo</span>
                  </div>
                  <div className="mt-3 text-xs text-[#71717A] dark:text-[#A1A1AA] space-y-1">
                    <div>✓ {p.credits.toLocaleString()} monthly credits</div>
                    <div>✓ Up to {p.employees} employees</div>
                    {selectedCycle !== 'monthly' && (
                      <div className="text-[#2D9B68] font-medium">✓ {selectedCycle === 'yearly' ? '20%' : '10%'} savings applied</div>
                    )}
                  </div>
                </div>

                <Button
                  size="xs"
                  variant={isCurrent ? 'outline' : 'lavender'}
                  disabled={isCurrent}
                  onClick={() => handleSelectPlan(p.id)}
                >
                  {isCurrent ? 'Current Plan' : `Switch (${selectedCycle})`}
                </Button>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Invoices History */}
      <Card className="p-5 space-y-3">
        <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
          Billing Invoices
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E7E7EB] dark:border-[#27272F] text-[#8B8B95] dark:text-[#71717A] uppercase text-[10px]">
                <th className="pb-2 font-semibold">Invoice ID</th>
                <th className="pb-2 font-semibold">Billing Period</th>
                <th className="pb-2 font-semibold">Amount</th>
                <th className="pb-2 font-semibold">Status</th>
                <th className="pb-2 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7EB] dark:divide-[#27272F]">
              <tr>
                <td className="py-2.5 font-mono text-[#0B0B0D] dark:text-[#F7F7F9]">INV-2026-0828</td>
                <td className="py-2.5 text-[#71717A] dark:text-[#A1A1AA]">Aug 28 – Sep 28, 2026</td>
                <td className="py-2.5 font-bold text-[#8F7CFF] mono-num">₹1,999</td>
                <td className="py-2.5 text-[#2D9B68] font-semibold">Paid</td>
                <td className="py-2.5 text-right">
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => downloadInvoiceDoc('INV-2026-0828', subscription.planName, subscription.priceINR)}
                    title="Download Official Invoice"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </Button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
