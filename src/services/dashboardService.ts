import { useAppStore } from '../stores/useAppStore';
import { CreditBalance, Subscription, NotificationItem, AIInsight, DashboardMetric } from '../types';

export const billingService = {
  async getCreditBalance(): Promise<CreditBalance> {
    return useAppStore.getState().creditBalance;
  },

  async getSubscription(): Promise<Subscription> {
    return useAppStore.getState().subscription;
  },

  async topUpCredits(amount: number): Promise<void> {
    useAppStore.getState().topUpCredits(amount);
  },

  async updateSubscription(planId: Subscription['planId'], cycle: Subscription['billingCycle']): Promise<void> {
    useAppStore.getState().updateSubscription(planId, cycle);
  },
};

export const notificationService = {
  async getNotifications(): Promise<NotificationItem[]> {
    return useAppStore.getState().notifications;
  },

  async markAsRead(id: string): Promise<void> {
    useAppStore.getState().markNotificationRead(id);
  },

  async markAllAsRead(): Promise<void> {
    useAppStore.getState().markAllNotificationsRead();
  },
};

export const dashboardService = {
  async getAIInsights(): Promise<AIInsight[]> {
    return useAppStore.getState().aiInsights;
  },

  async getKPIMetrics(timeRange: string = '30d'): Promise<DashboardMetric[]> {
    const leads = useAppStore.getState().leads;
    const proposals = useAppStore.getState().proposals;
    const wonLeads = leads.filter((l) => l.stage === 'won');
    const qualifiedLeads = leads.filter((l) => ['qualified', 'proposal', 'won'].includes(l.stage));

    return [
      {
        label: 'Leads Discovered',
        value: 2481 + (leads.length - 6),
        previousValue: 2170,
        changePercentage: 14.2,
        changeType: 'positive',
        sparklineData: [180, 220, 210, 240, 260, 290, 310, 340],
        periodLabel: 'vs previous period',
      },
      {
        label: 'Contacts Reached',
        value: 1204,
        previousValue: 1076,
        changePercentage: 11.8,
        changeType: 'positive',
        sparklineData: [110, 130, 125, 145, 160, 175, 190],
        periodLabel: 'vs previous period',
      },
      {
        label: 'Replies',
        value: 486,
        previousValue: 398,
        changePercentage: 22.1,
        changeType: 'positive',
        sparklineData: [35, 42, 48, 55, 62, 70, 78],
        periodLabel: 'vs previous period',
      },
      {
        label: 'Qualified Leads',
        value: 221 + (qualifiedLeads.length - 3),
        previousValue: 186,
        changePercentage: 18.4,
        changeType: 'positive',
        sparklineData: [18, 22, 25, 29, 34, 38, 42],
        periodLabel: 'vs previous period',
      },
      {
        label: 'Proposals Sent',
        value: 137 + (proposals.length - 2),
        previousValue: 118,
        changePercentage: 15.6,
        changeType: 'positive',
        sparklineData: [12, 14, 16, 18, 22, 25, 28],
        periodLabel: 'vs previous period',
      },
      {
        label: 'Conversions (Won)',
        value: 42 + (wonLeads.length - 1),
        previousValue: 33,
        changePercentage: 27.3,
        changeType: 'positive',
        sparklineData: [3, 4, 4, 6, 7, 8, 10],
        periodLabel: 'vs previous period',
      },
      {
        label: 'Closed Revenue',
        value: '₹18,40,000',
        previousValue: '₹14,78,000',
        changePercentage: 24.5,
        changeType: 'positive',
        sparklineData: [120, 150, 180, 210, 240, 290, 340],
        periodLabel: 'vs previous period',
      },
    ];
  },
};

export const analyticsService = {
  getRevenueData: () => [
    { period: 'May', revenue: 840000, forecast: 800000, deals: 18 },
    { period: 'Jun', revenue: 1120000, forecast: 1050000, deals: 24 },
    { period: 'Jul', revenue: 1380000, forecast: 1300000, deals: 31 },
    { period: 'Aug', revenue: 1620000, forecast: 1550000, deals: 36 },
    { period: 'Sep (Current)', revenue: 1840000, forecast: 1950000, deals: 42 },
  ],

  getLeadSourceData: () => [
    { source: 'Search discovery', count: 980, qualifiedRate: 24.2, revenue: 680000 },
    { source: 'Web signals', count: 640, qualifiedRate: 28.5, revenue: 520000 },
    { source: 'Existing contacts', count: 320, qualifiedRate: 36.8, revenue: 310000 },
    { source: 'Inbound leads', count: 280, qualifiedRate: 42.1, revenue: 230000 },
    { source: 'Referral', count: 180, qualifiedRate: 48.0, revenue: 100000 },
  ],

  getFunnelStages: () => [
    { stage: 'Discovered', count: 2481, dropoff: '51.5% dropoff', conversion: '100%' },
    { stage: 'Contacted', count: 1204, dropoff: '59.6% dropoff', conversion: '48.5%' },
    { stage: 'Replied', count: 486, dropoff: '54.5% dropoff', conversion: '19.6%' },
    { stage: 'Qualified', count: 221, dropoff: '38.0% dropoff', conversion: '8.9%' },
    { stage: 'Proposal', count: 137, dropoff: '69.3% dropoff', conversion: '5.5%' },
    { stage: 'Converted', count: 42, dropoff: 'Closed Deals', conversion: '1.7%' },
  ],

  getAIPrecisionMetrics: () => ({
    accuracyRate: 94.6,
    handoffSuccessRate: 96.2,
    avgResponseSpeedSec: 2.4,
    proposalsGenerated: 137,
    humanTimeSavedHours: 342,
  }),
};
