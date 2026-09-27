// About page demo data types — frontend only
// These types are designed to be swappable with real API responses later.

export type DemoLead = {
  id: string;
  company: string;
  industry: string;
  location: string;
  score: number;
  intent: 'low' | 'medium' | 'high';
  budget?: string;
  requirement?: string;
  signals: string[];
};

export type DemoEmployee = {
  id: string;
  name: string;
  role: string;
  leads: number;
  replies: number;
  qualified: number;
  conversions: number;
  revenue: number;
  productivity: number;
};

export type DemoCandidate = {
  id: string;
  name: string;
  matchScore: number;
  skills: { name: string; level: 'Strong' | 'Good' | 'Moderate' }[];
  experience: string;
  location: string;
  salaryFit: boolean;
  aiExplanation: string;
};

export type DemoMessage = {
  id: string;
  sender: 'customer' | 'ai';
  text: string;
  timestamp: string;
};

export type DemoReport = {
  customer: string;
  company: string;
  requirement: string;
  budget: string;
  timeline: string;
  location: string;
  intent: 'Low' | 'Medium' | 'High';
  nextAction: string;
};

export type DemoAnalytics = {
  leadsDiscovered: number;
  replies: number;
  qualified: number;
  proposals: number;
  conversions: number;
  revenue: string;
};
