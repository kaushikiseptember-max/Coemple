export type LeadSource =
  | 'search_discovery'
  | 'web_signals'
  | 'public_activity'
  | 'inbound'
  | 'referral'
  | 'existing_contacts'
  | 'manual_intake';

export type LeadIntent = 'low' | 'medium' | 'high';

export type LeadStage =
  | 'discovered'
  | 'contacted'
  | 'replied'
  | 'qualified'
  | 'proposal'
  | 'won'
  | 'lost';

export interface Company {
  id: string;
  name: string;
  domain: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  description: string;
  signals?: string[];
}

export interface Contact {
  id: string;
  companyId: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  linkedin?: string;
  isPrimary: boolean;
}

export interface LeadActivity {
  id: string;
  type: 'discovered' | 'outreach_sent' | 'reply_received' | 'ai_analyzed' | 'human_handoff' | 'proposal_generated' | 'proposal_opened' | 'stage_changed' | 'note_added';
  description: string;
  timestamp: string;
  author?: string;
}

export interface Lead {
  id: string;
  name: string; // Primary contact or reference name
  companyId: string;
  company: Company;
  contact: Contact;
  source: LeadSource;
  score: number; // 0 - 100
  intent: LeadIntent;
  stage: LeadStage;
  ownerId?: string;
  ownerName?: string;
  budgetMin?: number;
  budgetMax?: number;
  budgetFormatted?: string;
  location: string;
  requirement?: string;
  suggestedService?: string;
  matchReason?: string;
  signals: string[];
  confidenceScore: number;
  lastActivityAt: string;
  nextAction?: string;
  tags?: string[];
  timeline: LeadActivity[];
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  sender: 'ai' | 'human' | 'prospect';
  senderName: string;
  text: string;
  timestamp: string;
  intentDetected?: string;
}

export interface Conversation {
  id: string;
  leadId: string;
  leadName: string;
  companyName: string;
  channel: 'whatsapp' | 'email' | 'web_chat';
  status: 'active' | 'waiting_human' | 'completed' | 'archived';
  aiActive: boolean;
  handoffRequired: boolean;
  handoffReason?: string;
  requirementSummary?: {
    need: string;
    budget: string;
    timeline: string;
    decisionMaker: string;
    intent: 'high' | 'medium' | 'low';
    confidence: number;
    recommendedAction: string;
  };
  messages: Message[];
  unreadCount: number;
  lastMessageAt: string;
}

export interface ProposalDeliverable {
  id: string;
  title: string;
  description: string;
  estimatedDays: number;
}

export interface ProposalMilestone {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'completed';
}

export interface Proposal {
  id: string;
  leadId: string;
  companyName: string;
  contactName: string;
  title: string;
  status: 'draft' | 'sent' | 'opened' | 'replied' | 'accepted' | 'rejected';
  totalAmount: number;
  currency: string;
  aiGenerated: boolean;
  humanReviewed: boolean;
  sentAt?: string;
  openedCount: number;
  validUntil: string;
  clientUnderstanding: string;
  scopeOfWork: string[];
  deliverables: ProposalDeliverable[];
  milestones: ProposalMilestone[];
  termsAndConditions: string[];
  nextSteps: string[];
  createdAt: string;
  updatedAt: string;
}

export interface DiscoveryOpportunity {
  id: string;
  companyName: string;
  industry: string;
  location: string;
  matchScore: number;
  whyRelevant: string[];
  signals: string[];
  suggestedService: string;
  estimatedOpportunity: string;
  budgetMin: number;
  budgetMax: number;
  contactPerson: string;
  contactRole: string;
  status: 'discovered' | 'saved' | 'added_to_leads';
  rawQuery?: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  department: 'sales' | 'growth' | 'ops' | 'engineering';
  assignedLeadsCount: number;
  repliesCount: number;
  qualifiedCount: number;
  conversionsCount: number;
  totalRevenue: number;
  productivityScore: number;
  status: 'active' | 'away' | 'offline';
  workloadStatus: 'optimal' | 'heavy' | 'underloaded';
  aiInsight: string;
  recentActivity: {
    id: string;
    type: string;
    description: string;
    timestamp: string;
  }[];
}

export interface SkillMatch {
  skill: string;
  level: 'Strong' | 'Moderate' | 'Basic';
}

export interface Candidate {
  id: string;
  jobId: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  matchScore: number;
  skillMatches: SkillMatch[];
  experienceYears: number;
  experienceScore: number;
  location: string;
  locationScore: number;
  salaryExpectation: number;
  salaryFit: 'Yes' | 'Moderate' | 'No';
  salaryFitScore: number;
  overallScore: number;
  whyCandidate: string;
  missingRequirements?: string[];
  potentialConcerns?: string[];
  status: 'applied' | 'shortlisted' | 'rejected' | 'interviewing' | 'hired';
  portfolioUrl?: string;
  resumeSnippet?: string;
  createdAt: string;
}

export interface JobRequirement {
  id: string;
  title: string;
  department: string;
  experienceRequired: string;
  location: string;
  salaryRange: [number, number];
  skills: string[];
  education: string;
  employmentType: 'Full-time' | 'Contract' | 'Part-time';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Active' | 'Closed' | 'Draft';
  applicantsCount: number;
  shortlistedCount: number;
  createdAt: string;
}

export interface Report {
  id: string;
  title: string;
  type:
    | 'Lead report'
    | 'Conversation summary'
    | 'Weekly sales report'
    | 'Employee performance report'
    | 'Revenue report'
    | 'Campaign report'
    | 'Customer requirement report';
  createdDate: string;
  ownerName: string;
  status: 'Ready' | 'Generating';
  downloadFormat: 'PDF' | 'CSV' | 'JSON';
  summaryText: string;
  metricsSummary: Record<string, string | number>;
}

export interface AIInsight {
  id: string;
  type: 'opportunity' | 'risk' | 'performance' | 'recommendation';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  actionLabel?: string;
  actionRoute?: string;
  relatedEntityId?: string;
  isRead?: boolean;
}

export interface NotificationItem {
  id: string;
  type: 'hot_lead' | 'workload_alert' | 'proposal_activity' | 'hiring_match' | 'report_ready' | 'system';
  title: string;
  description: string;
  read: boolean;
  timestamp: string;
  linkRoute?: string;
}

export interface CreditUsageCategory {
  category: string;
  used: number;
  total: number;
  unit: string;
}

export interface CreditBalance {
  monthlyTotal: number;
  monthlyUsed: number;
  remaining: number;
  percentage: number;
  categories: CreditUsageCategory[];
  resetDate: string;
}

export interface Subscription {
  planId: 'starter' | 'growth' | 'business' | 'custom';
  planName: string;
  priceINR: number;
  billingCycle: 'monthly' | 'quarterly' | 'yearly';
  nextRenewal: string;
  creditLimit: number;
  employeeLimit: number;
  aiFeatures: string[];
}

export type UserRole = 'admin' | 'employee';

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  workspaceName: string;
  workspaceCategory: string;
}

export interface DashboardMetric {
  label: string;
  value: number | string;
  previousValue: number | string;
  changePercentage: number;
  changeType: 'positive' | 'negative' | 'neutral';
  sparklineData: number[];
  periodLabel: string;
}
