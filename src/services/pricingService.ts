import {
  pricingConfig,
  type BillingCycle,
  type CreditPack,
  type PricingPlan,
  type SubscriptionState,
} from '../config/pricing';

// These contracts keep the public page ready for a future billing provider.
// They deliberately return mock data until a backend is connected.
export const pricingService = {
  async getPlans(): Promise<readonly PricingPlan[]> {
    return pricingConfig.plans;
  },
  async getCreditPacks(): Promise<readonly CreditPack[]> {
    return pricingConfig.creditPacks;
  },
};

export const creditService = {
  async getUsage(): Promise<SubscriptionState> {
    return pricingConfig.demoSubscription;
  },
};

export const subscriptionService = {
  async previewPlanChange(planId: PricingPlan['id'], billingCycle: BillingCycle) {
    return { planId, billingCycle, status: 'preview' as const };
  },
};
