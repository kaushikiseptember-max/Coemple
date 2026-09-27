// About page mock services — returns local demo data.
// Replace these implementations with real API calls when backend is ready.
// e.g. replace `return DEMO_LEADS;` with `return fetch('/api/leads').then(r => r.json())`

import type {
  DemoLead,
  DemoEmployee,
  DemoCandidate,
  DemoMessage,
  DemoReport,
  DemoAnalytics,
} from '../types/about';

// ---------------------------------------------------------------------------
// DEMO DATA
// ---------------------------------------------------------------------------

const DEMO_LEADS: DemoLead[] = [
  {
    id: 'lead-001',
    company: 'ABC Retail',
    industry: 'Retail',
    location: 'Delhi',
    score: 92,
    intent: 'high',
    budget: '₹60,000 – ₹80,000',
    requirement: 'E-commerce website',
    signals: ['Active business', 'Relevant service fit', 'Recent online activity', 'Strong category match'],
  },
  {
    id: 'lead-002',
    company: 'UrbanNest Interiors',
    industry: 'Interior Design',
    location: 'Mumbai',
    score: 78,
    intent: 'medium',
    budget: '₹35,000 – ₹50,000',
    requirement: 'Portfolio & booking website',
    signals: ['Growing social presence', 'Recent enquiry activity', 'Location match'],
  },
  {
    id: 'lead-003',
    company: 'BluePeak Commerce',
    industry: 'FMCG Distribution',
    location: 'Pune',
    score: 65,
    intent: 'medium',
    budget: '₹25,000 – ₹40,000',
    requirement: 'Inventory management website',
    signals: ['Active business', 'Category match'],
  },
];

const DEMO_CONVERSATION: DemoMessage[] = [
  {
    id: 'msg-001',
    sender: 'ai',
    text: 'Hi! Thanks for reaching out to Nova Digital. Could you tell me more about what you are looking to build?',
    timestamp: '10:02 AM',
  },
  {
    id: 'msg-002',
    sender: 'customer',
    text: 'We are looking for an e-commerce website and want to launch within a month.',
    timestamp: '10:04 AM',
  },
  {
    id: 'msg-003',
    sender: 'ai',
    text: 'Thanks for that. To recommend the right approach, could you share your approximate budget and whether you already have a payment gateway provider?',
    timestamp: '10:04 AM',
  },
  {
    id: 'msg-004',
    sender: 'customer',
    text: 'Budget is around ₹60,000 to ₹80,000. We use Razorpay. We want the site to go live within 30 days.',
    timestamp: '10:06 AM',
  },
  {
    id: 'msg-005',
    sender: 'ai',
    text: 'Understood. Based on your requirement, a custom storefront with Razorpay integration and a 30-day delivery fits well within your budget. I will prepare a summary for our sales team to follow up with a detailed proposal.',
    timestamp: '10:06 AM',
  },
];

const DEMO_REPORT: DemoReport = {
  customer: 'Rahul Sharma',
  company: 'ABC Retail',
  requirement: 'E-commerce website with payment gateway',
  budget: '₹60,000 – ₹80,000',
  timeline: '30 days',
  location: 'Delhi',
  intent: 'High',
  nextAction: 'Human follow-up — send proposal',
};

const DEMO_ANALYTICS: DemoAnalytics = {
  leadsDiscovered: 2481,
  replies: 486,
  qualified: 221,
  proposals: 137,
  conversions: 42,
  revenue: '₹18.4L',
};

const DEMO_EMPLOYEES: DemoEmployee[] = [
  {
    id: 'emp-001',
    name: 'Priya Sharma',
    role: 'Sales Executive',
    leads: 80,
    replies: 56,
    qualified: 14,
    conversions: 5,
    revenue: 240000,
    productivity: 91,
  },
  {
    id: 'emp-002',
    name: 'Rohan Mehta',
    role: 'Sales Executive',
    leads: 95,
    replies: 21,
    qualified: 7,
    conversions: 1,
    revenue: 60000,
    productivity: 74,
  },
];

const DEMO_CANDIDATE: DemoCandidate = {
  id: 'cand-001',
  name: 'Aman Sharma',
  matchScore: 94,
  skills: [
    { name: 'Python', level: 'Strong' },
    { name: 'Django', level: 'Strong' },
    { name: 'AWS', level: 'Strong' },
    { name: 'PostgreSQL', level: 'Strong' },
  ],
  experience: '2.8 years',
  location: 'Bangalore',
  salaryFit: true,
  aiExplanation: 'Strong overlap with the required backend stack and experience range.',
};

// ---------------------------------------------------------------------------
// SERVICE FUNCTIONS
// Future: replace each `return` with an actual fetch() call.
// ---------------------------------------------------------------------------

export const aboutLeadService = {
  async getLeads(): Promise<DemoLead[]> {
    return DEMO_LEADS;
  },
  async getPrimaryLead(): Promise<DemoLead> {
    return DEMO_LEADS[0];
  },
};

export const aboutConversationService = {
  async getConversation(): Promise<DemoMessage[]> {
    return DEMO_CONVERSATION;
  },
};

export const aboutReportService = {
  async getReport(): Promise<DemoReport> {
    return DEMO_REPORT;
  },
};

export const aboutAnalyticsService = {
  async getAnalytics(): Promise<DemoAnalytics> {
    return DEMO_ANALYTICS;
  },
};

export const aboutEmployeeService = {
  async getEmployees(): Promise<DemoEmployee[]> {
    return DEMO_EMPLOYEES;
  },
};

export const aboutCandidateService = {
  async getCandidate(): Promise<DemoCandidate> {
    return DEMO_CANDIDATE;
  },
};
