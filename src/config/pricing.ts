export type BillingCycle = 'monthly' | 'quarterly' | 'yearly';

export type PricingPlan = {
  id: 'starter' | 'growth' | 'business' | 'scale';
  name: string;
  eyebrow: string;
  description: string;
  monthlyPrice?: number;
  quarterlyPrice?: number;
  yearlyPrice?: number;
  credits?: number;
  employeeLimit?: number;
  highlighted?: boolean;
  customPricing?: boolean;
  features: string[];
  detail: string;
  cta: string;
};

export type CreditPack = {
  id: string;
  credits: number;
  price: number;
};

export type SubscriptionState = {
  planId: PricingPlan['id'];
  billingCycle: BillingCycle;
  creditsRemaining: number;
  creditsIncluded: number;
  renewalDate: string;
};

export const pricingConfig = {
  currency: 'INR',
  billing: {
    monthly: { label: 'Monthly', periodLabel: '/ month', months: 1 },
    quarterly: { label: 'Quarterly', periodLabel: '/ month, billed quarterly', months: 3 },
    yearly: { label: 'Yearly', periodLabel: '/ month, billed yearly', months: 12 },
  } satisfies Record<BillingCycle, { label: string; periodLabel: string; months: number }>,
  policies: {
    taxesNotice: 'Taxes may apply.',
    creditsExpiry: 'Included credits reset with each billing period. Top-up availability and expiry are shown before purchase.',
    lowCreditNotice: 'When credits are low, CoEmple helps you control usage instead of silently creating unexpected costs.',
    trialNotice: 'Try CoEmple with a limited evaluation experience when it is available for your workspace.',
  },
  internal: {
    // Placeholder values for a future admin and billing integration. Never render these publicly.
    estimatedCostPerCredit: 0,
    targetGrossMargin: 0.7,
  },
  plans: [
    {
      id: 'starter',
      name: 'Starter',
      eyebrow: 'For solo founders',
      description: 'A low-risk way to systemize early growth work.',
      monthlyPrice: 499,
      quarterlyPrice: 1347.3,
      yearlyPrice: 4790.4,
      credits: 500,
      employeeLimit: 1,
      features: ['Lead discovery', 'Basic lead scoring', 'Limited AI research', 'Proposal generation', 'Lead CRM and basic reports'],
      detail: 'Best for getting started with controlled usage.',
      cta: 'Start with Starter',
    },
    {
      id: 'growth',
      name: 'Growth',
      eyebrow: 'For active sales workflows',
      description: 'Run a meaningful AI-assisted growth workflow.',
      monthlyPrice: 999,
      quarterlyPrice: 2697.3,
      yearlyPrice: 9590.4,
      credits: 1500,
      employeeLimit: 3,
      highlighted: true,
      features: ['Everything in Starter', 'Advanced lead scoring', 'Follow-up automation', 'Advanced proposals', 'Analytics, saved views and workflows'],
      detail: 'A balanced capacity for small businesses and agencies.',
      cta: 'Choose Growth',
    },
    {
      id: 'business',
      name: 'Business',
      eyebrow: 'For growing teams',
      description: 'Manage growth and people from one system.',
      monthlyPrice: 1999,
      quarterlyPrice: 5397.3,
      yearlyPrice: 19190.4,
      credits: 4000,
      employeeLimit: 10,
      features: ['Everything in Growth', 'Employee dashboards and assignments', 'Performance analytics', 'Recruitment intelligence', 'Advanced reporting and workflows'],
      detail: 'For teams making CoEmple part of daily operations.',
      cta: 'Choose Business',
    },
    {
      id: 'scale',
      name: 'Scale',
      eyebrow: 'For custom operations',
      description: 'Build a tailored CoEmple operating layer.',
      customPricing: true,
      features: ['Custom credits and usage', 'Multiple teams and permissions', 'Enterprise integrations', 'Tailored onboarding', 'Custom data, AI and support options'],
      detail: 'Designed for high-volume and complex workflows.',
      cta: 'Talk to Sales',
    },
  ] satisfies PricingPlan[],
  creditCosts: {
    leadDiscovery: 5,
    aiResearch: 8,
    basicClassification: 1,
    proposalGeneration: 4,
    reportGeneration: 3,
    deepResearch: 15,
    longConversation: 10,
    candidateAnalysis: 12,
  },
  creditPacks: [
    { id: 'boost', credits: 1000, price: 299 },
    { id: 'momentum', credits: 5000, price: 1299 },
    { id: 'capacity', credits: 10000, price: 2299 },
  ] satisfies CreditPack[],
  demoSubscription: {
    planId: 'growth',
    billingCycle: 'yearly',
    creditsRemaining: 1080,
    creditsIncluded: 1500,
    renewalDate: '01 October 2026',
  } satisfies SubscriptionState,
} as const;

export const calculatePlanPrice = (plan: PricingPlan, cycle: BillingCycle) => {
  if (plan.customPricing) return null;

  const total = cycle === 'monthly'
    ? plan.monthlyPrice!
    : cycle === 'quarterly'
      ? plan.quarterlyPrice!
      : plan.yearlyPrice!;
  const months = pricingConfig.billing[cycle].months;
  const monthlyEquivalent = total / months;
  const monthlyBase = plan.monthlyPrice!;
  const savingPercent = cycle === 'monthly' ? 0 : ((monthlyBase - monthlyEquivalent) / monthlyBase) * 100;

  return { total, months, monthlyEquivalent, savingPercent };
};

export const formatINR = (value: number, maximumFractionDigits = 0) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: pricingConfig.currency,
    maximumFractionDigits,
  }).format(value);
