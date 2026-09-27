export type EnquiryType =
  | 'sales'
  | 'demo'
  | 'support'
  | 'partnership'
  | 'enterprise'
  | 'general';

export type PreferredContactMethod = 'email' | 'phone' | 'video';

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  companySize?: string;
  industry?: string;
  enquiryType: EnquiryType;
  helpWith?: string;
  preferredContact?: PreferredContactMethod;
  message: string;
  createdAt: string;
  status: 'submitted' | 'processing' | 'received';
}

export interface InquiryFormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  companySize: string;
  industry: string;
  enquiryType: EnquiryType;
  helpWith: string;
  preferredContact: PreferredContactMethod;
  message: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  enquiryType?: string;
  message?: string;
}

export interface EnquiryOptionConfig {
  value: EnquiryType;
  label: string;
  helperText: string;
  topicPlaceholder: string;
}

export const ENQUIRY_CONFIGS: Record<EnquiryType, EnquiryOptionConfig> = {
  sales: {
    value: 'sales',
    label: 'Sales & Growth',
    helperText: 'Tell us about your business, goals and current workflow.',
    topicPlaceholder: 'e.g., Scaling outbound sales for agency pipeline',
  },
  demo: {
    value: 'demo',
    label: 'Product Demo',
    helperText: 'Tell us which parts of CoEmple you would like to see.',
    topicPlaceholder: 'e.g., Lead discovery engine and proposal generator',
  },
  support: {
    value: 'support',
    label: 'Technical Support',
    helperText: 'Include your workspace details and describe the issue.',
    topicPlaceholder: 'e.g., Workspace integration or credit allocation issue',
  },
  partnership: {
    value: 'partnership',
    label: 'Partnership',
    helperText: 'Tell us what you would like to build together.',
    topicPlaceholder: 'e.g., Technology integration or co-selling collaboration',
  },
  enterprise: {
    value: 'enterprise',
    label: 'Enterprise',
    helperText: 'Tell us about your team size, custom workflows, and compliance needs.',
    topicPlaceholder: 'e.g., 200+ user deployment with custom security audit',
  },
  general: {
    value: 'general',
    label: 'General Question',
    helperText: 'Share your question and we will route it to the right person.',
    topicPlaceholder: 'e.g., General inquiry about platform availability',
  },
};
