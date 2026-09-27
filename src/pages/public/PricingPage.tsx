import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Crown,
  FileText,
  Gauge,
  Layers3,
  LockKeyhole,
  Minus,
  Network,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Dialog } from '../../components/ui/Dialog';
import { cn } from '../../lib/utils';
import {
  calculatePlanPrice,
  formatINR,
  pricingConfig,
  type BillingCycle,
  type PricingPlan,
} from '../../config/pricing';

type PlanId = PricingPlan['id'];
type ModalMode = 'plan' | 'topup' | 'feature' | 'sales' | null;
type ComparisonValue = 'check' | 'dash' | string;

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const sectionReveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.45 },
};

const planGuide: Array<{ id: PlanId; title: string; text: string }> = [
  { id: 'starter', title: "I'm just starting", text: 'I need a low-commitment way to systemize early growth.' },
  { id: 'growth', title: 'I have a small active sales operation', text: 'I need repeatable lead and follow-up workflows.' },
  { id: 'business', title: 'I have a team', text: 'I need customer acquisition plus employee visibility.' },
  { id: 'scale', title: 'I need custom scale', text: 'I need custom usage, controls and workflows.' },
];

const creditActions = [
  { label: 'Basic lead enrichment', key: 'basicClassification', text: 'Adds useful context without charging for simply viewing a lead.' },
  { label: 'AI classification', key: 'basicClassification', text: 'Helps categorize and prioritize incoming opportunities.' },
  { label: 'Proposal generation', key: 'proposalGeneration', text: 'Creates a structured first draft from your opportunity data.' },
  { label: 'Deep web research', key: 'deepResearch', text: 'Uses more intensive research and processing.' },
  { label: 'Long AI conversation', key: 'longConversation', text: 'Usage varies with the length and work performed.' },
  { label: 'Candidate analysis', key: 'candidateAnalysis', text: 'Processes richer candidate and requirement context.' },
] as const;

const comparisonCategories: Array<{
  name: string;
  rows: Array<{ label: string; values: Record<PlanId, ComparisonValue> }>;
}> = [
  {
    name: 'Core',
    rows: [
      { label: 'Lead discovery', values: { starter: 'Limited', growth: 'Expanded', business: 'High capacity', scale: 'Custom' } },
      { label: 'Lead scoring', values: { starter: 'Basic', growth: 'Advanced', business: 'Advanced', scale: 'Custom' } },
      { label: 'Lead CRM', values: { starter: 'check', growth: 'check', business: 'check', scale: 'check' } },
      { label: 'AI conversations', values: { starter: 'Limited', growth: 'More capacity', business: 'High capacity', scale: 'Custom' } },
      { label: 'Proposal generation', values: { starter: 'check', growth: 'Advanced', business: 'Advanced', scale: 'Custom' } },
      { label: 'Reports and analytics', values: { starter: 'Basic', growth: 'Advanced', business: 'Advanced', scale: 'Custom' } },
    ],
  },
  {
    name: 'Automation',
    rows: [
      { label: 'Follow-ups', values: { starter: 'Limited', growth: 'check', business: 'check', scale: 'Custom' } },
      { label: 'Workflow automation', values: { starter: 'Limited', growth: 'check', business: 'Advanced', scale: 'Custom' } },
      { label: 'AI research', values: { starter: 'Limited', growth: 'Expanded', business: 'High capacity', scale: 'Custom' } },
      { label: 'Advanced automation', values: { starter: 'dash', growth: 'dash', business: 'check', scale: 'Custom' } },
    ],
  },
  {
    name: 'Team',
    rows: [
      { label: 'Employees', values: { starter: '1 admin', growth: '3 people', business: '10 people', scale: 'Custom' } },
      { label: 'Employee dashboard', values: { starter: 'dash', growth: 'dash', business: 'check', scale: 'check' } },
      { label: 'Lead assignment', values: { starter: 'dash', growth: 'dash', business: 'check', scale: 'check' } },
      { label: 'Employee analytics', values: { starter: 'dash', growth: 'dash', business: 'check', scale: 'check' } },
    ],
  },
  {
    name: 'Recruitment',
    rows: [
      { label: 'Hiring requirements', values: { starter: 'dash', growth: 'dash', business: 'check', scale: 'check' } },
      { label: 'Candidate matching', values: { starter: 'dash', growth: 'dash', business: 'check', scale: 'check' } },
      { label: 'Candidate comparison', values: { starter: 'dash', growth: 'dash', business: 'check', scale: 'check' } },
      { label: 'Recruitment intelligence', values: { starter: 'dash', growth: 'dash', business: 'check', scale: 'Custom' } },
    ],
  },
  {
    name: 'Usage',
    rows: [
      { label: 'Monthly credits', values: { starter: '500', growth: '1,500', business: '4,000', scale: 'Custom' } },
      { label: 'Credit top-ups', values: { starter: 'check', growth: 'check', business: 'check', scale: 'check' } },
      { label: 'Usage analytics', values: { starter: 'Basic', growth: 'check', business: 'Advanced', scale: 'Custom' } },
    ],
  },
  {
    name: 'Support',
    rows: [
      { label: 'Support level', values: { starter: 'Standard', growth: 'Standard', business: 'Priority', scale: 'Tailored' } },
      { label: 'Custom support', values: { starter: 'dash', growth: 'dash', business: 'dash', scale: 'check' } },
    ],
  },
];

const creditBand = (cost: number, usageBased = false) => {
  if (usageBased) return 'Usage-based';
  if (cost <= 2) return 'Small credit cost';
  if (cost <= 6) return 'Moderate credit cost';
  return 'Higher credit cost';
};

const ComparisonCell: React.FC<{ value: ComparisonValue }> = ({ value }) => {
  if (value === 'check') return <Check className="mx-auto h-4 w-4 text-[#2D9B68]" aria-label="Included" />;
  if (value === 'dash') return <Minus className="mx-auto h-4 w-4 text-[#A1A1AA]" aria-label="Not included" />;
  return <span className="text-[11px] font-medium text-[#52525B] dark:text-[#D4D4D8]">{value}</span>;
};

export const PricingPage: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('yearly');
  const [highlightedPlan, setHighlightedPlan] = useState<PlanId>('growth');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>('business');
  const [selectedPackId, setSelectedPackId] = useState(pricingConfig.creditPacks[0].id);
  const [usageAlerts, setUsageAlerts] = useState(true);
  const [pauseHighCost, setPauseHighCost] = useState(true);
  const [autoTopUp, setAutoTopUp] = useState(false);
  const [prospectingPeople, setProspectingPeople] = useState(2);
  const [prospectingHours, setProspectingHours] = useState(20);
  const [communicationHours, setCommunicationHours] = useState(12);
  const [hourlyCost, setHourlyCost] = useState(350);
  const [leadVolume, setLeadVolume] = useState(120);

  const currentPlan = pricingConfig.plans.find((plan) => plan.id === pricingConfig.demoSubscription.planId) ?? pricingConfig.plans[1];
  const selectedPlan = pricingConfig.plans.find((plan) => plan.id === selectedPlanId) ?? pricingConfig.plans[2];
  const selectedPack = pricingConfig.creditPacks.find((pack) => pack.id === selectedPackId) ?? pricingConfig.creditPacks[0];
  const remainingPercentage = Math.round((pricingConfig.demoSubscription.creditsRemaining / pricingConfig.demoSubscription.creditsIncluded) * 100);
  const planChangeIsDowngrade = !selectedPlan.customPricing && !currentPlan.customPricing && selectedPlan.monthlyPrice! < currentPlan.monthlyPrice!;

  const roi = useMemo(() => {
    const weeklyHours = prospectingPeople * (prospectingHours + communicationHours);
    const monthlyWorkload = Math.round(weeklyHours * 4.33);
    const annualWorkload = monthlyWorkload * 12;
    const volumeFactor = leadVolume >= 500 ? 0.25 : leadVolume >= 200 ? 0.22 : 0.2;
    return {
      monthlyWorkload,
      annualWorkload,
      capacity: Math.round(monthlyWorkload * volumeFactor),
      contextCost: monthlyWorkload * hourlyCost,
    };
  }, [communicationHours, hourlyCost, leadVolume, prospectingHours, prospectingPeople]);

  const openPlanDialog = (planId: PlanId) => {
    setSelectedPlanId(planId);
    setModalMode(planId === 'scale' ? 'sales' : 'plan');
  };

  const faqs = [
    ['What are CoEmple credits?', 'Credits represent processing work CoEmple performs, such as research, discovery, generation and analysis. Opening records, filtering, moving a lead stage, viewing previous reports and creating notes do not use credits.'],
    ['Which features consume credits?', 'Expensive work, including lead discovery, AI research, AI conversations, deep research, proposal generation, document generation and advanced candidate analysis, can consume credits. The exact weights are centrally configurable.'],
    ['What happens when I run out of credits?', pricingConfig.policies.lowCreditNotice + ' The specific renewal and top-up rules are confirmed in your workspace before an action is taken.'],
    ['Can I buy additional credits?', 'Credit top-ups are available where enabled for your plan. Pack size, price and expiry are configurable business rules and are shown before checkout.'],
    ['Can I upgrade later?', 'Yes. A plan-change preview shows the new allowance and capabilities before a future billing integration confirms the change.'],
    ['Can I downgrade my plan?', 'Yes, subject to active billing rules. CoEmple should show affected employee seats, credits, automations and recruitment features before a downgrade takes effect.'],
    ['Can I add employees?', 'Business includes employee capacity and team intelligence. Scale can be tailored for larger workforce requirements.'],
    ['Which plan is best for a small business?', 'Growth is designed for a small business with a repeatable sales workflow. Starter is a lower-commitment path for very early activity, while Business is intended for teams.'],
    ['Can I switch from monthly to yearly?', 'Billing cadence can be changed through subscription controls, subject to the final billing policy. Yearly pricing is shown transparently with its billed total.'],
    ['Do unused credits roll over?', pricingConfig.policies.creditsExpiry],
  ];

  return (
    <div className="overflow-hidden bg-[#F7F7F9] dark:bg-[#0B0B0D]">
      <section className="relative border-b border-[#E7E7EB] bg-[#FFFFFF] dark:border-[#27272F] dark:bg-[#0B0B0D]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(ellipse_at_72%_15%,rgba(143,124,255,0.18),transparent_48%)] dark:bg-[radial-gradient(ellipse_at_72%_15%,rgba(143,124,255,0.14),transparent_48%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-8">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-[#EEEAFE] px-3 py-1.5 text-[11px] font-semibold text-[#6F5CE7] dark:border-[rgba(143,124,255,0.32)] dark:bg-[rgba(143,124,255,0.12)] dark:text-[#C9C1FF]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Transparent, usage-aware pricing
            </div>
            <h1 className="max-w-3xl text-4xl font-bold tracking-[-0.045em] text-[#0B0B0D] dark:text-[#F7F7F9] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Choose the level of leverage your business needs.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52525B] dark:text-[#C4C4CC] sm:text-lg">
              Start with the essentials, add intelligence as you grow, and scale usage without paying for capabilities you do not need.
            </p>
            <p className="mt-4 text-sm text-[#71717A] dark:text-[#A1A1AA]">Every plan is designed around clear usage and practical business value.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" variant="lavender" onClick={() => scrollToSection('comparison')} rightIcon={<ArrowRight className="h-4 w-4" />}>Compare plans</Button>
              <Link to="/features"><Button size="lg" variant="outline" className="w-full sm:w-auto">See how CoEmple works</Button></Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }} className="mx-auto w-full max-w-md lg:ml-auto">
            <div className="rounded-2xl border border-[#DDD6FE] bg-[#FFFFFF]/90 p-4 shadow-[0_18px_55px_-26px_rgba(111,92,231,0.42)] backdrop-blur dark:border-[rgba(143,124,255,0.28)] dark:bg-[#141417]/90 sm:p-5">
              <div className="flex items-center justify-between border-b border-[#E7E7EB] pb-4 dark:border-[#27272F]">
                <div><p className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">CoEmple workspace</p><p className="mt-1 text-[11px] text-[#8B8B95]">Illustrative dashboard data</p></div>
                <div className="rounded-md border border-[#DDD6FE] bg-[#EEEAFE] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.13em] text-[#6F5CE7] dark:border-[rgba(143,124,255,0.25)] dark:bg-[rgba(143,124,255,0.12)] dark:text-[#C9C1FF]">Live view</div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  ['Leads', '1,204', Search],
                  ['Qualified', '221', CheckCircle2],
                  ['Proposals', '137', FileText],
                  ['Revenue', '₹18.4L', BarChart3],
                ].map(([label, value, Icon]) => {
                  const MetricIcon = Icon as React.ElementType;
                  return <div key={label as string} className="rounded-xl border border-[#E7E7EB] bg-[#F7F7F9] p-3 dark:border-[#27272F] dark:bg-[#1A1A1F]"><div className="flex items-center justify-between text-[10px] font-medium text-[#71717A]"><span>{label as string}</span><MetricIcon className="h-3.5 w-3.5 text-[#8F7CFF]" /></div><p className="mt-2 text-lg font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">{value as string}</p></div>;
                })}
              </div>
              <div className="mt-4 rounded-xl bg-[#0B0B0D] p-4 text-white dark:bg-[#22222A]">
                <div className="flex items-center justify-between"><div><p className="text-xs font-semibold">Credits</p><p className="mt-1 text-[11px] text-[#C4C4CC]">Current workspace allowance</p></div><span className="text-sm font-bold">68%</span></div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15"><motion.div initial={{ width: 0 }} animate={{ width: '68%' }} transition={{ duration: 0.9, delay: 0.4 }} className="h-full rounded-full bg-[#8F7CFF]" /></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <main>
        <motion.section {...sectionReveal} className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-2xl border border-[#E7E7EB] bg-[#FFFFFF] p-6 dark:border-[#27272F] dark:bg-[#141417] lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8F7CFF]">Why pricing works this way</p><h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">Start small. Scale when your growth demands it.</h2></div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ['Clear allowance', 'Every plan includes a defined amount of processing capacity.'],
                ['Practical value', 'Pay for the intelligence and usage your business actually needs.'],
                ['Room to grow', 'Move to more capacity when your workflow needs it.'],
              ].map(([title, text]) => <div key={title} className="border-l-2 border-[#C9C1FF] pl-4 dark:border-[#6F5CE7]"><h3 className="text-sm font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{title}</h3><p className="mt-2 text-xs leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">{text}</p></div>)}
            </div>
          </div>
        </motion.section>

        <section id="plans" className="scroll-mt-24 border-y border-[#E7E7EB] bg-[#FFFFFF] py-16 dark:border-[#27272F] dark:bg-[#141417] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...sectionReveal} className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8F7CFF]">Plans that grow with you</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9] sm:text-4xl">Choose a plan with the right amount of capacity.</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">Yearly is recommended for the strongest value and a simpler annual commitment.</p>
              <div className="mt-7 inline-flex rounded-xl border border-[#E7E7EB] bg-[#F7F7F9] p-1 dark:border-[#27272F] dark:bg-[#0B0B0D]" role="tablist" aria-label="Billing cycle">
                {(Object.keys(pricingConfig.billing) as BillingCycle[]).map((cycle) => {
                  const isSelected = billingCycle === cycle;
                  const suffix = cycle === 'quarterly' ? 'About 10% less' : cycle === 'yearly' ? 'Save up to 20%' : '';
                  return <button key={cycle} type="button" role="tab" aria-selected={isSelected} onClick={() => setBillingCycle(cycle)} className={cn('rounded-lg px-3 py-2 text-xs font-semibold transition-all sm:px-4', isSelected ? 'bg-[#8F7CFF] text-white shadow-subtle' : 'text-[#71717A] hover:text-[#0B0B0D] dark:text-[#A1A1AA] dark:hover:text-[#F7F7F9]')}><span>{pricingConfig.billing[cycle].label}</span>{suffix && <span className={cn('ml-1.5 text-[10px]', isSelected ? 'text-white/80' : 'text-[#8F7CFF]')}>{suffix}</span>}</button>;
                })}
              </div>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {pricingConfig.plans.map((plan, index) => {
                const price = calculatePlanPrice(plan, billingCycle);
                const isChosen = highlightedPlan === plan.id;
                return <motion.article key={plan.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.06 }} className={cn('relative flex min-h-full flex-col rounded-2xl border p-5 transition-all sm:p-6', plan.highlighted ? 'border-[#8F7CFF] bg-[#EEEAFE]/70 shadow-[0_16px_36px_-28px_rgba(111,92,231,0.7)] dark:bg-[rgba(143,124,255,0.1)]' : plan.id === 'scale' ? 'border-[#D5D5DC] bg-[#0B0B0D] text-white dark:border-[#3F3F4E]' : 'border-[#E7E7EB] bg-[#FFFFFF] dark:border-[#27272F] dark:bg-[#0B0B0D]', isChosen && !plan.highlighted && plan.id !== 'scale' && 'ring-2 ring-[#C9C1FF] dark:ring-[rgba(143,124,255,0.38)]')}>
                  {plan.highlighted && <div className="absolute -top-3 left-5 rounded-full bg-[#8F7CFF] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">Most popular</div>}
                  {isChosen && !plan.highlighted && <div className={cn('absolute -top-3 right-5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em]', plan.id === 'scale' ? 'bg-[#C9C1FF] text-[#0B0B0D]' : 'bg-[#0B0B0D] text-white dark:bg-[#F7F7F9] dark:text-[#0B0B0D]')}>Your match</div>}
                  <div><p className={cn('text-[10px] font-bold uppercase tracking-[0.15em]', plan.id === 'scale' ? 'text-[#C9C1FF]' : 'text-[#8F7CFF]')}>{plan.eyebrow}</p><h3 className={cn('mt-2 text-xl font-bold tracking-tight', plan.id === 'scale' ? 'text-white' : 'text-[#0B0B0D] dark:text-[#F7F7F9]')}>{plan.name}</h3><p className={cn('mt-2 min-h-10 text-xs leading-relaxed', plan.id === 'scale' ? 'text-[#D4D4D8]' : 'text-[#71717A] dark:text-[#A1A1AA]')}>{plan.description}</p></div>
                  <div className={cn('my-6 border-y py-5', plan.id === 'scale' ? 'border-white/15' : 'border-[#E7E7EB] dark:border-[#27272F]')}>
                    {price ? <><div className="flex items-end gap-1"><motion.span key={plan.id + '-' + billingCycle} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className={cn('text-3xl font-bold tracking-[-0.04em]', plan.id === 'scale' ? 'text-white' : 'text-[#0B0B0D] dark:text-[#F7F7F9]')}>{formatINR(price.monthlyEquivalent, billingCycle === 'monthly' ? 0 : 2)}</motion.span><span className="mb-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">/ month</span></div><p className="mt-1.5 text-[11px] text-[#71717A] dark:text-[#A1A1AA]">{billingCycle === 'monthly' ? 'Billed monthly' : formatINR(price.total, 2) + ' billed ' + (billingCycle === 'yearly' ? 'yearly' : 'quarterly')}</p>{price.savingPercent > 0 && <p className="mt-1 text-[11px] font-semibold text-[#6F5CE7] dark:text-[#C9C1FF]">About {Math.round(price.savingPercent)}% lower than monthly</p>}</> : <><div className="text-3xl font-bold tracking-[-0.04em] text-white">Custom</div><p className="mt-1.5 text-[11px] text-[#D4D4D8]">Designed around your workflow</p></>}
                  </div>
                  <div className="space-y-4"><div className={cn('flex items-center gap-2 rounded-lg px-3 py-2.5', plan.id === 'scale' ? 'bg-white/10' : 'bg-[#F7F7F9] dark:bg-[#1A1A1F]')}><Zap className={cn('h-4 w-4', plan.id === 'scale' ? 'text-[#C9C1FF]' : 'text-[#8F7CFF]')} /><span className={cn('text-xs font-semibold', plan.id === 'scale' ? 'text-white' : 'text-[#0B0B0D] dark:text-[#F7F7F9]')}>{plan.credits ? plan.credits.toLocaleString('en-IN') + ' credits / month' : 'Custom credit allowance'}</span></div><ul className="space-y-2.5">{plan.features.map((feature) => <li key={feature} className="flex gap-2 text-xs leading-relaxed"><Check className={cn('mt-0.5 h-3.5 w-3.5 shrink-0', plan.id === 'scale' ? 'text-[#C9C1FF]' : 'text-[#2D9B68]')} /><span className={plan.id === 'scale' ? 'text-[#E4E4E9]' : 'text-[#52525B] dark:text-[#D4D4D8]'}>{feature}</span></li>)}</ul></div>
                  <div className="mt-auto pt-7"><Button size="md" variant={plan.highlighted ? 'lavender' : plan.id === 'scale' ? 'secondary' : 'outline'} className={cn('w-full', plan.id === 'scale' && 'bg-white text-[#0B0B0D] hover:bg-[#EAEAF0]')} onClick={() => openPlanDialog(plan.id)} rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>{plan.cta}</Button><p className={cn('mt-3 text-center text-[10px] leading-relaxed', plan.id === 'scale' ? 'text-[#B7B7C0]' : 'text-[#8B8B95] dark:text-[#71717A]')}>{plan.detail}</p></div>
                </motion.article>;
              })}
            </div>
            <div className="mt-6 flex flex-col items-center justify-center gap-2 text-center text-[11px] text-[#71717A] dark:text-[#A1A1AA] sm:flex-row"><ShieldCheck className="h-3.5 w-3.5 text-[#8F7CFF]" /><span>{pricingConfig.policies.taxesNotice} Credits and plan rules are displayed before billing is confirmed.</span></div>
          </div>
        </section>

        <motion.section {...sectionReveal} id="credits" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8F7CFF]">A transparent credit system</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">Credits power the work CoEmple performs for you.</h2><p className="mt-4 text-sm leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">Resource-intensive tasks use credits. Everyday actions such as opening the dashboard, filtering, moving a lead stage, viewing a prior report and creating notes do not.</p><div className="mt-7 rounded-xl border border-[#DDD6FE] bg-[#EEEAFE] p-4 dark:border-[rgba(143,124,255,0.28)] dark:bg-[rgba(143,124,255,0.1)]"><p className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">A clearer way to control usage</p><p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#C4C4CC]">{pricingConfig.policies.lowCreditNotice}</p></div></div>
            <div className="grid gap-3 sm:grid-cols-2">{creditActions.map((action) => { const cost = pricingConfig.creditCosts[action.key]; return <div key={action.label} className="rounded-xl border border-[#E7E7EB] bg-[#FFFFFF] p-4 dark:border-[#27272F] dark:bg-[#141417]"><div className="flex items-start justify-between gap-3"><h3 className="text-sm font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{action.label}</h3><span className="shrink-0 rounded-full bg-[#EEEAFE] px-2 py-1 text-[10px] font-semibold text-[#6F5CE7] dark:bg-[rgba(143,124,255,0.13)] dark:text-[#C9C1FF]">{creditBand(cost, action.key === 'longConversation')}</span></div><p className="mt-2 text-xs leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">{action.text}</p></div>; })}<p className="sm:col-span-2 px-1 text-[10px] leading-relaxed text-[#8B8B95] dark:text-[#71717A]">Illustrative frontend labels only. Action weights are centrally configurable and are not final production economics.</p></div>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-2xl bg-[#0B0B0D] p-6 text-white sm:p-7"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#C9C1FF]">Demo usage state</p><h3 className="mt-2 text-xl font-bold">Your capacity, at a glance.</h3></div><span className="rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-[#E4E4E9]">{currentPlan.name} workspace</span></div><div className="mt-7 flex items-end justify-between"><div><span className="text-3xl font-bold tracking-tight">{pricingConfig.demoSubscription.creditsRemaining.toLocaleString('en-IN')}</span><span className="ml-1 text-sm text-[#C4C4CC]">/ {pricingConfig.demoSubscription.creditsIncluded.toLocaleString('en-IN')} credits</span></div><span className="text-sm font-semibold text-[#C9C1FF]">{remainingPercentage}% remaining</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15"><motion.div initial={{ width: 0 }} whileInView={{ width: remainingPercentage + '%' }} viewport={{ once: true }} transition={{ duration: 0.75 }} className="h-full rounded-full bg-[#8F7CFF]" /></div><div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-xs sm:grid-cols-3"><div><p className="text-[#AFAFB8]">Used credits</p><p className="mt-1 font-semibold">{(pricingConfig.demoSubscription.creditsIncluded - pricingConfig.demoSubscription.creditsRemaining).toLocaleString('en-IN')}</p></div><div><p className="text-[#AFAFB8]">Reset date</p><p className="mt-1 font-semibold">{pricingConfig.demoSubscription.renewalDate}</p></div><div><p className="text-[#AFAFB8]">Estimated remaining</p><p className="mt-1 font-semibold">About 135 proposals</p></div></div></div>
            <div className="rounded-2xl border border-[#E7E7EB] bg-[#FFFFFF] p-6 dark:border-[#27272F] dark:bg-[#141417]"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#8F7CFF]">Optional top-ups</p><h3 className="mt-2 text-xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">Need more usage?</h3></div><Plus className="h-5 w-5 text-[#8F7CFF]" /></div><div className="mt-5 space-y-2">{pricingConfig.creditPacks.map((pack) => <button key={pack.id} type="button" onClick={() => setSelectedPackId(pack.id)} className={cn('flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-colors focus-ring', selectedPackId === pack.id ? 'border-[#8F7CFF] bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.1)]' : 'border-[#E7E7EB] hover:border-[#C9C1FF] dark:border-[#27272F] dark:hover:border-[rgba(143,124,255,0.4)]')}><span className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">+{pack.credits.toLocaleString('en-IN')} credits</span><span className="text-xs font-semibold text-[#6F5CE7] dark:text-[#C9C1FF]">{formatINR(pack.price)}</span></button>)}</div><Button size="sm" variant="outline" className="mt-5 w-full" onClick={() => setModalMode('topup')}>Add credits</Button><p className="mt-3 text-[10px] leading-relaxed text-[#8B8B95] dark:text-[#71717A]">Top-up pricing and availability are centrally configurable. {pricingConfig.policies.creditsExpiry}</p></div>
          </div>
        </motion.section>

        <motion.section {...sectionReveal} id="comparison" className="scroll-mt-24 border-y border-[#E7E7EB] bg-[#FFFFFF] py-16 dark:border-[#27272F] dark:bg-[#141417] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="flex flex-col justify-between gap-4 md:flex-row md:items-end"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8F7CFF]">Plan comparison</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">Compare CoEmple plans.</h2><p className="mt-3 text-sm leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">Feature access is organized around meaningful capability and scale, not artificial limits.</p></div><button type="button" onClick={() => setModalMode('feature')} className="inline-flex items-center gap-2 text-left text-xs font-semibold text-[#6F5CE7] hover:text-[#5844D1] focus-ring dark:text-[#C9C1FF]"><LockKeyhole className="h-4 w-4" />See an advanced feature upgrade</button></div>
            <div className="mt-9 overflow-x-auto rounded-xl border border-[#E7E7EB] dark:border-[#27272F]" tabIndex={0} aria-label="CoEmple plan feature comparison"><table className="w-full min-w-[760px] border-collapse text-left"><thead><tr className="border-b border-[#E7E7EB] bg-[#F7F7F9] dark:border-[#27272F] dark:bg-[#0B0B0D]"><th scope="col" className="w-[27%] px-5 py-4 text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Capability</th>{pricingConfig.plans.map((plan) => <th key={plan.id} scope="col" className={cn('px-3 py-4 text-center text-xs font-semibold', plan.highlighted ? 'text-[#6F5CE7] dark:text-[#C9C1FF]' : 'text-[#0B0B0D] dark:text-[#F7F7F9]')}>{plan.name}{plan.highlighted && <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.12em] text-[#8F7CFF]">Most popular</span>}</th>)}</tr></thead><tbody>{comparisonCategories.map((category) => <React.Fragment key={category.name}><tr className="border-y border-[#E7E7EB] bg-[#EEEAFE]/60 dark:border-[#27272F] dark:bg-[rgba(143,124,255,0.08)]"><th colSpan={5} scope="colgroup" className="px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6F5CE7] dark:text-[#C9C1FF]">{category.name}</th></tr>{category.rows.map((row) => <tr key={row.label} className="border-b border-[#E7E7EB]/75 last:border-0 dark:border-[#27272F]"><th scope="row" className="px-5 py-3 text-xs font-medium text-[#52525B] dark:text-[#D4D4D8]">{row.label}</th>{pricingConfig.plans.map((plan) => <td key={plan.id} className={cn('px-3 py-3 text-center', plan.highlighted && 'bg-[#EEEAFE]/35 dark:bg-[rgba(143,124,255,0.04)]')}><ComparisonCell value={row.values[plan.id]} /></td>)}</tr>)}</React.Fragment>)}</tbody></table></div>
          </div>
        </motion.section>

        <motion.section {...sectionReveal} className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#E7E7EB] bg-[#FFFFFF] p-6 dark:border-[#27272F] dark:bg-[#141417] sm:p-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8F7CFF]">What you are paying for</p><h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">More than software access.</h2><p className="mt-4 text-sm leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">CoEmple helps organize opportunity discovery, processing, automation, AI work and visibility in one operating layer. It is designed to reduce the repetitive work required to find, qualify and manage opportunities.</p><div className="mt-7 grid grid-cols-2 gap-3">{[['Opportunity discovery', Search], ['AI processing', Bot], ['Workflow automation', RefreshCw], ['Business visibility', Gauge]].map(([label, Icon]) => { const ItemIcon = Icon as React.ElementType; return <div key={label as string} className="rounded-lg bg-[#F7F7F9] p-3 dark:bg-[#1A1A1F]"><ItemIcon className="h-4 w-4 text-[#8F7CFF]" /><p className="mt-3 text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{label as string}</p></div>; })}</div></div>
            <div className="rounded-2xl bg-[#0B0B0D] p-6 text-white sm:p-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9C1FF]">A more leveraged workflow</p><h2 className="mt-3 text-2xl font-bold tracking-tight">Give a small team more leverage before adding more overhead.</h2><div className="mt-7 grid grid-cols-[1fr_auto_1fr] items-center gap-3"><div className="rounded-xl bg-white/5 p-4"><p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#B7B7C0]">Traditional</p><ul className="mt-3 space-y-2 text-xs text-[#E4E4E9]"><li>Manual research</li><li>Manual outreach</li><li>Spreadsheet tracking</li><li>Manual reporting</li></ul></div><ArrowRight className="h-5 w-5 text-[#8F7CFF]" /><div className="rounded-xl border border-[#8F7CFF]/35 bg-[#8F7CFF]/13 p-4"><p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#C9C1FF]">CoEmple</p><ul className="mt-3 space-y-2 text-xs text-white"><li>Discovery</li><li>AI assistance</li><li>Qualification and CRM</li><li>Analytics</li></ul></div></div><p className="mt-5 text-[11px] leading-relaxed text-[#B7B7C0]">CoEmple supports the workflow; it does not claim to replace employees or guarantee a specific business outcome.</p></div>
          </div>
        </motion.section>

        <motion.section {...sectionReveal} id="calculator" className="scroll-mt-24 border-y border-[#E7E7EB] bg-[#EEEAFE]/45 py-16 dark:border-[#27272F] dark:bg-[rgba(143,124,255,0.06)] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mx-auto max-w-3xl text-center"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8F7CFF]">Illustrative calculator</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">Estimate the value of your current workflow.</h2><p className="mt-3 text-sm leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">This shows estimated workload and potential capacity, not guaranteed financial savings or results.</p></div>
            <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]"><div className="rounded-2xl border border-[#E7E7EB] bg-[#FFFFFF] p-5 dark:border-[#27272F] dark:bg-[#141417] sm:p-7"><div className="grid gap-5 sm:grid-cols-2"><label className="text-xs font-semibold text-[#52525B] dark:text-[#D4D4D8]">People involved in prospecting<input aria-label="People involved in prospecting" type="number" min="1" max="50" value={prospectingPeople} onChange={(event) => setProspectingPeople(Math.max(1, Number(event.target.value) || 1))} className="mt-2 block h-10 w-full rounded-lg border border-[#E7E7EB] bg-[#F7F7F9] px-3 text-sm font-semibold text-[#0B0B0D] outline-none focus:border-[#8F7CFF] dark:border-[#27272F] dark:bg-[#0B0B0D] dark:text-[#F7F7F9]" /></label><label className="text-xs font-semibold text-[#52525B] dark:text-[#D4D4D8]">Prospecting hours / week<input aria-label="Prospecting hours per week" type="number" min="0" max="100" value={prospectingHours} onChange={(event) => setProspectingHours(Math.max(0, Number(event.target.value) || 0))} className="mt-2 block h-10 w-full rounded-lg border border-[#E7E7EB] bg-[#F7F7F9] px-3 text-sm font-semibold text-[#0B0B0D] outline-none focus:border-[#8F7CFF] dark:border-[#27272F] dark:bg-[#0B0B0D] dark:text-[#F7F7F9]" /></label><label className="text-xs font-semibold text-[#52525B] dark:text-[#D4D4D8]">Repetitive communication hours / week<input aria-label="Repetitive customer communication hours per week" type="number" min="0" max="100" value={communicationHours} onChange={(event) => setCommunicationHours(Math.max(0, Number(event.target.value) || 0))} className="mt-2 block h-10 w-full rounded-lg border border-[#E7E7EB] bg-[#F7F7F9] px-3 text-sm font-semibold text-[#0B0B0D] outline-none focus:border-[#8F7CFF] dark:border-[#27272F] dark:bg-[#0B0B0D] dark:text-[#F7F7F9]" /></label><label className="text-xs font-semibold text-[#52525B] dark:text-[#D4D4D8]">Average employee hourly cost<input aria-label="Average employee hourly cost" type="number" min="0" step="50" value={hourlyCost} onChange={(event) => setHourlyCost(Math.max(0, Number(event.target.value) || 0))} className="mt-2 block h-10 w-full rounded-lg border border-[#E7E7EB] bg-[#F7F7F9] px-3 text-sm font-semibold text-[#0B0B0D] outline-none focus:border-[#8F7CFF] dark:border-[#27272F] dark:bg-[#0B0B0D] dark:text-[#F7F7F9]" /></label><label className="text-xs font-semibold text-[#52525B] dark:text-[#D4D4D8] sm:col-span-2">Monthly lead volume<input aria-label="Monthly lead volume" type="range" min="10" max="1000" step="10" value={leadVolume} onChange={(event) => setLeadVolume(Number(event.target.value))} className="mt-3 block w-full accent-[#8F7CFF]" /><span className="mt-1.5 block text-[11px] font-medium text-[#8F7CFF]">{leadVolume.toLocaleString('en-IN')} leads / month</span></label></div></div>
              <AnimatePresence mode="wait"><motion.div key={roi.monthlyWorkload + '-' + roi.capacity} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="rounded-2xl bg-[#0B0B0D] p-6 text-white sm:p-7"><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#C9C1FF]">Your illustrative view</p><div className="mt-6 space-y-5"><div><p className="text-sm text-[#C4C4CC]">Estimated monthly manual workload</p><p className="mt-1 text-3xl font-bold tracking-tight">{roi.monthlyWorkload.toLocaleString('en-IN')} hours</p></div><div className="grid grid-cols-2 gap-4 border-y border-white/10 py-5"><div><p className="text-[11px] text-[#B7B7C0]">Estimated annual workload</p><p className="mt-1 text-lg font-bold">{roi.annualWorkload.toLocaleString('en-IN')} hrs</p></div><div><p className="text-[11px] text-[#B7B7C0]">Potential capacity unlocked</p><p className="mt-1 text-lg font-bold">{roi.capacity}+ hrs / mo</p></div></div><p className="text-xs leading-relaxed text-[#D4D4D8]">Potentially {roi.capacity}+ hours/month of repetitive work are represented in this workflow. This is not a savings promise.</p></div></motion.div></AnimatePresence></div>
            <p className="mt-4 text-center text-[10px] text-[#8B8B95] dark:text-[#71717A]">Nova Digital example: 2 people, 20 prospecting hours per week each and 12 hours of repetitive communication. Illustrative example — actual results vary.</p>
          </div>
        </motion.section>

        <motion.section {...sectionReveal} className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8F7CFF]">Which plan is for me?</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">How should I choose?</h2><p className="mt-4 text-sm leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">Choose based on how you work today. Your selection highlights the most relevant plan without hiding the other options.</p></div><div className="grid gap-3 sm:grid-cols-2">{planGuide.map((item) => <button key={item.id} type="button" onClick={() => { setHighlightedPlan(item.id); scrollToSection('plans'); }} className={cn('group rounded-xl border p-5 text-left transition-all focus-ring', highlightedPlan === item.id ? 'border-[#8F7CFF] bg-[#EEEAFE] shadow-subtle dark:bg-[rgba(143,124,255,0.1)]' : 'border-[#E7E7EB] bg-[#FFFFFF] hover:border-[#C9C1FF] dark:border-[#27272F] dark:bg-[#141417] dark:hover:border-[rgba(143,124,255,0.4)]')}><div className="flex items-start justify-between gap-3"><h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#0B0B0D] dark:text-[#F7F7F9]">{item.title}</h3><ArrowRight className="h-4 w-4 shrink-0 text-[#8F7CFF] transition-transform group-hover:translate-x-0.5" /></div><p className="mt-3 text-xs leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">{item.text}</p><p className="mt-4 text-xs font-semibold text-[#6F5CE7] dark:text-[#C9C1FF]">Recommended: {pricingConfig.plans.find((plan) => plan.id === item.id)?.name}</p></button>)}</div></div>
          <div className="mt-10"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8F7CFF]">Choose based on how you work</p><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[['Solo founder', 'Need a low-cost way to systemize early growth.', Sparkles], ['Small business', 'Need repeatable lead and follow-up workflows.', Network], ['Growing team', 'Need customer acquisition plus employee visibility.', Users], ['High-volume operation', 'Need custom usage and workflows.', Layers3]].map(([title, text, Icon]) => { const TileIcon = Icon as React.ElementType; return <div key={title as string} className="rounded-xl border border-[#E7E7EB] bg-[#FFFFFF] p-4 dark:border-[#27272F] dark:bg-[#141417]"><TileIcon className="h-4 w-4 text-[#8F7CFF]" /><h3 className="mt-4 text-sm font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{title as string}</h3><p className="mt-2 text-xs leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">{text as string}</p></div>; })}</div></div>
        </motion.section>

        <motion.section {...sectionReveal} className="border-y border-[#E7E7EB] bg-[#FFFFFF] py-16 dark:border-[#27272F] dark:bg-[#141417] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid gap-9 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8F7CFF]">Cost control</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">Controls that keep usage intentional.</h2><p className="mt-4 text-sm leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">These are frontend previews of usage controls. A future workspace can connect them to real billing and automation rules.</p></div><div className="rounded-2xl border border-[#E7E7EB] bg-[#F7F7F9] p-5 dark:border-[#27272F] dark:bg-[#0B0B0D] sm:p-6"><div className="space-y-3">
            {[
              ['Usage alerts', 'Notify me when usage reaches 80%.', usageAlerts, setUsageAlerts],
              ['Low-credit protection', 'Pause high-cost automations when credits are low.', pauseHighCost, setPauseHighCost],
              ['Auto top-up', 'Add a selected credit pack when the approved limit is reached.', autoTopUp, setAutoTopUp],
            ].map(([title, text, enabled, setEnabled]) => <div key={title as string} className="flex items-center justify-between gap-5 rounded-xl border border-[#E7E7EB] bg-[#FFFFFF] p-4 dark:border-[#27272F] dark:bg-[#141417]"><div><p className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{title as string}</p><p className="mt-1 text-[11px] leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">{text as string}</p></div><button type="button" role="switch" aria-checked={enabled as boolean} aria-label={title as string} onClick={() => (setEnabled as React.Dispatch<React.SetStateAction<boolean>>)(!(enabled as boolean))} className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors focus-ring', enabled ? 'bg-[#8F7CFF]' : 'bg-[#D5D5DC] dark:bg-[#3F3F4E]')}><span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform', enabled ? 'translate-x-5.5' : 'translate-x-0.5')} /></button></div>)}
            </div><div className="mt-4 flex items-center gap-2 rounded-lg bg-[#EEEAFE] px-3 py-2.5 text-[11px] leading-relaxed text-[#52525B] dark:bg-[rgba(143,124,255,0.1)] dark:text-[#D4D4D8]"><BellRing className="h-4 w-4 shrink-0 text-[#8F7CFF]" />Controls do not create unexpected charges by themselves; the final billing system determines all permissions and limits.</div></div></div></div>
        </motion.section>

        <motion.section {...sectionReveal} id="faq" className="scroll-mt-24 mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
          <div className="text-center"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8F7CFF]">FAQ</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">Clear answers before you commit.</h2></div>
          <div className="mt-9 divide-y divide-[#E7E7EB] overflow-hidden rounded-xl border border-[#E7E7EB] bg-[#FFFFFF] dark:divide-[#27272F] dark:border-[#27272F] dark:bg-[#141417]">{faqs.map(([question, answer], index) => { const expanded = openFaq === index; return <div key={question}><button type="button" aria-expanded={expanded} aria-controls={'faq-' + index} onClick={() => setOpenFaq(expanded ? null : index)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-ring"><span className="text-sm font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{question}</span><ChevronDown className={cn('h-4 w-4 shrink-0 text-[#8F7CFF] transition-transform', expanded && 'rotate-180')} /></button><AnimatePresence initial={false}>{expanded && <motion.div id={'faq-' + index} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden"><p className="px-5 pb-5 text-xs leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">{answer}</p></motion.div>}</AnimatePresence></div>; })}</div>
        </motion.section>

        <section className="border-t border-[#E7E7EB] bg-[#0B0B0D] py-16 text-white dark:border-[#27272F] sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9C1FF]">Controlled cost. Clear value. Room to scale.</p><h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Do not pay for more software. Pay for more leverage.</h2><p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#C4C4CC]">CoEmple is designed to help businesses automate repetitive growth work, organize opportunity data and give teams better visibility as they scale.</p><div className="mt-9 grid gap-3 text-left sm:grid-cols-3">{[['Controlled cost', 'Pay according to usage.', CircleDollarSign], ['Clear value', 'Know what your plan includes.', CheckCircle2], ['Room to scale', 'Upgrade only when your workflow needs more capacity.', Crown]].map(([title, text, Icon]) => { const BenefitIcon = Icon as React.ElementType; return <div key={title as string} className="rounded-xl border border-white/12 bg-white/5 p-4"><BenefitIcon className="h-4 w-4 text-[#C9C1FF]" /><p className="mt-3 text-xs font-semibold">{title as string}</p><p className="mt-1 text-[11px] leading-relaxed text-[#C4C4CC]">{text as string}</p></div>; })}</div><h3 className="mt-14 text-2xl font-bold tracking-tight sm:text-3xl">Start small. Build smarter. Scale when you are ready.</h3><p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#C4C4CC]">Begin with the workflow your business needs today and expand CoEmple as your team and opportunity pipeline grow.</p><div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><Button size="lg" variant="lavender" onClick={() => openPlanDialog('starter')} rightIcon={<ArrowRight className="h-4 w-4" />}>Start with Starter</Button><Button size="lg" variant="secondary" onClick={() => scrollToSection('comparison')}>Compare all plans</Button></div></div>
        </section>
      </main>

      <Dialog isOpen={modalMode === 'plan'} onClose={() => setModalMode(null)} maxWidth="md" title={planChangeIsDowngrade ? 'Before you downgrade' : 'Preview ' + currentPlan.name + ' → ' + selectedPlan.name} description={planChangeIsDowngrade ? 'Review what could be affected before a plan change is confirmed.' : 'This is a frontend preview. No billing change will be processed.'}>
        {planChangeIsDowngrade ? <div className="space-y-4"><p className="text-sm leading-relaxed text-[#52525B] dark:text-[#D4D4D8]">Moving from {currentPlan.name} to {selectedPlan.name} may affect the following workspace capabilities:</p><ul className="space-y-3">{['Employee seats above the new plan limit', 'Available monthly credits and top-up settings', 'Advanced workflows and reporting', 'Recruitment intelligence features'].map((item) => <li key={item} className="flex gap-2 text-xs text-[#52525B] dark:text-[#D4D4D8]"><Minus className="h-4 w-4 shrink-0 text-[#D99727]" />{item}</li>)}</ul><p className="rounded-lg bg-[#F7F7F9] p-3 text-[11px] leading-relaxed text-[#71717A] dark:bg-[#1A1A1F] dark:text-[#A1A1AA]">A future billing integration should confirm the effective date and how any affected data or permissions are handled.</p></div> : <div className="space-y-5"><div className="rounded-xl border border-[#DDD6FE] bg-[#EEEAFE] p-4 dark:border-[rgba(143,124,255,0.28)] dark:bg-[rgba(143,124,255,0.1)]"><p className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">You gain with {selectedPlan.name}</p><div className="mt-3 grid gap-2 sm:grid-cols-2">{selectedPlan.features.slice(0, 4).map((feature) => <span key={feature} className="flex gap-2 text-[11px] text-[#52525B] dark:text-[#D4D4D8]"><Plus className="h-3.5 w-3.5 shrink-0 text-[#6F5CE7]" />{feature}</span>)}</div></div><div className="grid grid-cols-2 gap-3"><div className="rounded-lg border border-[#E7E7EB] p-3 dark:border-[#27272F]"><p className="text-[10px] uppercase tracking-[0.12em] text-[#8B8B95]">Current plan</p><p className="mt-1 text-sm font-semibold">{currentPlan.name}</p></div><div className="rounded-lg border border-[#E7E7EB] p-3 dark:border-[#27272F]"><p className="text-[10px] uppercase tracking-[0.12em] text-[#8B8B95]">New plan</p><p className="mt-1 text-sm font-semibold">{selectedPlan.name}</p></div></div><Button size="md" variant="lavender" className="w-full" onClick={() => setModalMode(null)}>View {selectedPlan.name} in billing</Button></div>}
      </Dialog>

      <Dialog isOpen={modalMode === 'topup'} onClose={() => setModalMode(null)} maxWidth="sm" title="Add credit capacity" description="Frontend preview — no payment will be processed."><div className="space-y-4"><div className="rounded-xl border border-[#DDD6FE] bg-[#EEEAFE] p-4 dark:border-[rgba(143,124,255,0.28)] dark:bg-[rgba(143,124,255,0.1)]"><p className="text-sm font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">{selectedPack.credits.toLocaleString('en-IN')} additional credits</p><p className="mt-1 text-xs text-[#6F5CE7] dark:text-[#C9C1FF]">{formatINR(selectedPack.price)}</p></div><p className="text-xs leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">The connected billing service would validate the pack, taxes, payment method and active credit policy before adding any balance.</p><Button className="w-full" variant="lavender" onClick={() => setModalMode(null)}>Continue to billing preview</Button></div></Dialog>

      <Dialog isOpen={modalMode === 'feature'} onClose={() => setModalMode(null)} maxWidth="sm" title="Advanced recruitment intelligence" description="Available on Business and tailored Scale workspaces."><div className="space-y-4"><p className="text-sm leading-relaxed text-[#52525B] dark:text-[#D4D4D8]">Your current plan can support growth work. Business adds candidate matching, employee visibility, advanced workflows and a larger credit allowance for teams operating at a broader scale.</p><div className="rounded-xl bg-[#F7F7F9] p-4 dark:bg-[#1A1A1F]"><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8B8B95]">Required plan</p><p className="mt-1 text-sm font-semibold">Business</p></div><Button className="w-full" variant="lavender" onClick={() => { setModalMode(null); openPlanDialog('business'); }}>View Business</Button></div></Dialog>

      <Dialog isOpen={modalMode === 'sales'} onClose={() => setModalMode(null)} maxWidth="sm" title="Build a tailored CoEmple operating layer" description="For high-volume, multi-team and complex workflows."><div className="space-y-4"><p className="text-sm leading-relaxed text-[#52525B] dark:text-[#D4D4D8]">Scale can be configured around expected processing capacity, permissions, integrations, employee needs and onboarding requirements.</p><div className="rounded-xl border border-[#E7E7EB] p-4 text-xs leading-relaxed text-[#71717A] dark:border-[#27272F] dark:text-[#A1A1AA]">There is no fake fixed enterprise price. A future sales flow can prepare the right configuration before commercial terms are discussed.</div><Link to="/contact" onClick={() => setModalMode(null)}><Button className="w-full" variant="lavender">Talk to Sales</Button></Link></div></Dialog>
    </div>
  );
};
