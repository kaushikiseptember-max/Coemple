import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  Lead,
  Company,
  Contact,
  Conversation,
  Proposal,
  DiscoveryOpportunity,
  Employee,
  Candidate,
  JobRequirement,
  Report,
  AIInsight,
  NotificationItem,
  CreditBalance,
  Subscription,
  CurrentUser,
  UserRole,
  LeadStage,
} from '../types';
import {
  initialCurrentUser,
  initialCompanies,
  initialContacts,
  initialLeads,
  initialConversations,
  initialProposals,
  initialDiscoveryOpportunities,
  initialEmployees,
  initialJobRequirements,
  initialCandidates,
  initialReports,
  initialAIInsights,
  initialNotifications,
  initialCreditBalance,
  initialSubscription,
} from '../mocks/initialData';

interface AppState {
  // User & Workspace
  currentUser: CurrentUser;
  isSidebarCollapsed: boolean;
  isCommandPaletteOpen: boolean;
  isSearchModalOpen: boolean;

  // Domain data
  companies: Company[];
  contacts: Contact[];
  leads: Lead[];
  conversations: Conversation[];
  proposals: Proposal[];
  discoveryOpportunities: DiscoveryOpportunity[];
  employees: Employee[];
  jobRequirements: JobRequirement[];
  candidates: Candidate[];
  reports: Report[];
  aiInsights: AIInsight[];
  notifications: NotificationItem[];
  creditBalance: CreditBalance;
  subscription: Subscription;

  // UI Actions
  setUserRole: (role: UserRole) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebar: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setSearchModalOpen: (open: boolean) => void;

  // Lead Actions
  updateLeadStage: (leadId: string, stage: LeadStage) => void;
  assignLead: (leadId: string, employeeId: string) => void;
  updateLeadDetails: (leadId: string, updates: Partial<Lead>) => void;
  addLeadFromDiscovery: (opportunityId: string) => string;
  addManualLead: (lead: {
    name: string;
    companyName: string;
    industry: string;
    email: string;
    phone: string;
    location: string;
    budget: number;
    requirement: string;
    stage?: LeadStage;
    intent?: 'high' | 'medium' | 'low';
    ownerId?: string;
  }) => string;

  // Reports Actions
  addReport: (report: Omit<Report, 'id' | 'createdDate'>) => void;

  // AI & Settings Actions
  customGeminiApiKey: string;
  setCustomGeminiApiKey: (key: string) => void;
  restoreWorkspaceData: (data: any) => boolean;

  // Discovery Actions
  runDiscoveryQuery: (query: string, filters?: any) => Promise<DiscoveryOpportunity[]>;
  toggleSaveDiscovery: (id: string) => void;

  // Conversation Actions
  sendMessage: (conversationId: string, text: string, sender?: 'human' | 'prospect', intentDetected?: string) => void;
  sendAIMessage: (conversationId: string, text: string, intentDetected?: string, handoffRequired?: boolean) => void;
  takeOverConversation: (conversationId: string) => void;
  toggleAIForConversation: (conversationId: string, active: boolean) => void;

  // Proposal Actions
  createProposalForLead: (leadId: string, customParams?: Partial<Proposal>) => Proposal;
  updateProposal: (proposalId: string, updates: Partial<Proposal>) => void;
  sendProposalToClient: (proposalId: string) => void;
  updateProposalStatus: (proposalId: string, status: Proposal['status']) => void;

  // Workforce & Recruitment Actions
  createJobRequirement: (req: Omit<JobRequirement, 'id' | 'createdAt' | 'applicantsCount' | 'shortlistedCount'>) => void;
  updateCandidateStatus: (candidateId: string, status: Candidate['status']) => void;
  reassignEmployeeWorkload: (fromEmpId: string, toEmpId: string, count: number) => void;

  // Notification Actions
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (notif: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => void;

  // Billing & Credits Actions
  useCredits: (amount: number, categoryName: string) => boolean;
  topUpCredits: (amount: number) => void;
  updateSubscription: (planId: Subscription['planId'], cycle: Subscription['billingCycle']) => void;

  // Reset
  resetAllData: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: initialCurrentUser,
      isSidebarCollapsed: false,
      isCommandPaletteOpen: false,
      isSearchModalOpen: false,

      companies: initialCompanies,
      contacts: initialContacts,
      leads: initialLeads,
      conversations: initialConversations,
      proposals: initialProposals,
      discoveryOpportunities: initialDiscoveryOpportunities,
      employees: initialEmployees,
      jobRequirements: initialJobRequirements,
      candidates: initialCandidates,
      reports: initialReports,
      aiInsights: initialAIInsights,
      notifications: initialNotifications,
      creditBalance: initialCreditBalance,
      subscription: initialSubscription,
      customGeminiApiKey: '',

      setCustomGeminiApiKey: (key: string) => set({ customGeminiApiKey: key }),

      setUserRole: (role) => {
        set((state) => ({
          currentUser: { ...state.currentUser, role },
        }));
      },

      setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),
      toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
      setCommandPaletteOpen: (open) => set({ isCommandPaletteOpen: open }),
      setSearchModalOpen: (open) => set({ isSearchModalOpen: open }),

      // Lead Actions
      updateLeadStage: (leadId, stage) => {
        set((state) => {
          const updatedLeads = state.leads.map((lead) => {
            if (lead.id === leadId) {
              const timeline = [
                {
                  id: `act-${Date.now()}`,
                  type: 'stage_changed' as const,
                  description: `Lead stage changed to ${stage.toUpperCase()}`,
                  timestamp: new Date().toISOString(),
                  author: state.currentUser.name,
                },
                ...lead.timeline,
              ];
              return { ...lead, stage, timeline, updatedAt: new Date().toISOString() };
            }
            return lead;
          });
          return { leads: updatedLeads };
        });
      },

      assignLead: (leadId, employeeId) => {
        const employee = get().employees.find((e) => e.id === employeeId);
        if (!employee) return;

        set((state) => {
          const updatedLeads = state.leads.map((lead) => {
            if (lead.id === leadId) {
              const timeline = [
                {
                  id: `act-${Date.now()}`,
                  type: 'human_handoff' as const,
                  description: `Lead assigned to ${employee.name}`,
                  timestamp: new Date().toISOString(),
                  author: state.currentUser.name,
                },
                ...lead.timeline,
              ];
              return {
                ...lead,
                ownerId: employee.id,
                ownerName: employee.name,
                timeline,
                updatedAt: new Date().toISOString(),
              };
            }
            return lead;
          });

          // Update employee lead count
          const updatedEmployees = state.employees.map((emp) => {
            if (emp.id === employeeId) {
              return { ...emp, assignedLeadsCount: emp.assignedLeadsCount + 1 };
            }
            return emp;
          });

          return { leads: updatedLeads, employees: updatedEmployees };
        });
      },

      updateLeadDetails: (leadId, updates) => {
        set((state) => ({
          leads: state.leads.map((l) => (l.id === leadId ? { ...l, ...updates, updatedAt: new Date().toISOString() } : l)),
        }));
      },

      addLeadFromDiscovery: (opportunityId) => {
        const opp = get().discoveryOpportunities.find((o) => o.id === opportunityId);
        if (!opp) return '';

        const newLeadId = `lead-${Date.now()}`;
        const newCompanyId = `comp-${Date.now()}`;
        const newContactId = `cont-${Date.now()}`;

        const newCompany: Company = {
          id: newCompanyId,
          name: opp.companyName,
          domain: `${opp.companyName.toLowerCase().replace(/\s+/g, '')}.in`,
          industry: opp.industry,
          size: '10-50 employees',
          location: opp.location,
          website: `https://${opp.companyName.toLowerCase().replace(/\s+/g, '')}.in`,
          description: opp.whyRelevant.join('. '),
          signals: opp.signals,
        };

        const newContact: Contact = {
          id: newContactId,
          companyId: newCompanyId,
          name: opp.contactPerson,
          role: opp.contactRole,
          email: `${opp.contactPerson.toLowerCase().replace(/\s+/g, '.')}@${newCompany.domain}`,
          phone: '+91 98110 ' + Math.floor(10000 + Math.random() * 90000),
          isPrimary: true,
        };

        const newLead: Lead = {
          id: newLeadId,
          name: opp.contactPerson,
          companyId: newCompanyId,
          company: newCompany,
          contact: newContact,
          source: 'search_discovery',
          score: opp.matchScore,
          intent: opp.matchScore >= 90 ? 'high' : opp.matchScore >= 80 ? 'medium' : 'low',
          stage: 'discovered',
          budgetMin: opp.budgetMin,
          budgetMax: opp.budgetMax,
          budgetFormatted: opp.estimatedOpportunity,
          location: opp.location,
          requirement: opp.suggestedService,
          suggestedService: opp.suggestedService,
          matchReason: opp.whyRelevant[0],
          signals: opp.signals,
          confidenceScore: opp.matchScore,
          lastActivityAt: new Date().toISOString(),
          nextAction: 'Initiate AI outreach on WhatsApp/Email.',
          tags: [opp.industry, 'Discovery Lead'],
          timeline: [
            {
              id: `act-${Date.now()}`,
              type: 'discovered',
              description: `Discovered from search signals: ${opp.whyRelevant[0]}`,
              timestamp: new Date().toISOString(),
            },
          ],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          companies: [newCompany, ...state.companies],
          contacts: [newContact, ...state.contacts],
          leads: [newLead, ...state.leads],
          discoveryOpportunities: state.discoveryOpportunities.map((o) =>
            o.id === opportunityId ? { ...o, status: 'added_to_leads' } : o
          ),
        }));

        get().addNotification({
          type: 'hot_lead',
          title: `New lead added: ${opp.companyName}`,
          description: `Discovered with match score ${opp.matchScore}% for ${opp.suggestedService}.`,
          linkRoute: `/app/leads/${newLeadId}`,
        });

        return newLeadId;
      },

      addManualLead: (leadInput) => {
        const newLeadId = `lead-${Date.now()}`;
        const newCompanyId = `comp-${Date.now()}`;
        const newContactId = `cont-${Date.now()}`;
        const domain = `${leadInput.companyName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'company'}.com`;

        const newCompany: Company = {
          id: newCompanyId,
          name: leadInput.companyName,
          domain,
          industry: leadInput.industry || 'Technology & Services',
          size: '10-50 employees',
          location: leadInput.location || 'India',
          website: `https://${domain}`,
          description: `${leadInput.companyName} - Direct intake prospect requiring ${leadInput.requirement || 'business solutions'}.`,
          signals: ['Direct Contact', 'Verified High Value Prospect'],
        };

        const newContact: Contact = {
          id: newContactId,
          companyId: newCompanyId,
          name: leadInput.name,
          role: 'Decision Maker',
          email: leadInput.email || `contact@${domain}`,
          phone: leadInput.phone || '+91 98000 00000',
          isPrimary: true,
        };

        const assignedEmployee = leadInput.ownerId
          ? get().employees.find((e) => e.id === leadInput.ownerId)
          : undefined;

        const intent = leadInput.intent ?? 'high';
        const score = intent === 'high' ? 92 : intent === 'medium' ? 78 : 65;

        const newLead: Lead = {
          id: newLeadId,
          name: leadInput.name,
          companyId: newCompanyId,
          company: newCompany,
          contact: newContact,
          ownerId: leadInput.ownerId,
          ownerName: assignedEmployee ? assignedEmployee.name : undefined,
          source: 'manual_intake',
          score,
          intent,
          stage: leadInput.stage || 'discovered',
          budgetMin: Math.floor(leadInput.budget * 0.8),
          budgetMax: leadInput.budget,
          budgetFormatted: `₹${(leadInput.budget).toLocaleString('en-IN')}`,
          location: leadInput.location || 'India',
          requirement: leadInput.requirement,
          suggestedService: leadInput.requirement,
          matchReason: 'Manually qualified high-priority business lead',
          signals: ['Direct Intake', 'Priority Prospect'],
          confidenceScore: score,
          lastActivityAt: new Date().toISOString(),
          nextAction: 'Review requirement and dispatch preliminary introduction.',
          tags: [leadInput.industry || 'Commercial', 'Direct Lead'],
          timeline: [
            {
              id: `act-${Date.now()}`,
              type: 'discovered',
              description: `Lead created manually with budget of ₹${leadInput.budget.toLocaleString('en-IN')}.`,
              timestamp: new Date().toISOString(),
            },
          ],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        // Create initial conversation thread for this lead
        const newConversation: Conversation = {
          id: `conv-${Date.now()}`,
          leadId: newLeadId,
          leadName: leadInput.name,
          companyName: leadInput.companyName,
          channel: 'whatsapp',
          aiActive: true,
          status: 'active',
          handoffRequired: false,
          unreadCount: 0,
          requirementSummary: {
            need: leadInput.requirement,
            budget: `₹${leadInput.budget.toLocaleString('en-IN')}`,
            timeline: '30-45 days',
            decisionMaker: leadInput.name,
            intent,
            confidence: score,
            recommendedAction: 'Review requirement and dispatch preliminary introduction.',
          },
          messages: [
            {
              id: `msg-${Date.now()}`,
              conversationId: `conv-${Date.now()}`,
              sender: 'ai',
              senderName: 'CoEmple AI Specialist',
              text: `Hello ${leadInput.name}! Thank you for connecting with us regarding ${leadInput.requirement}. I'd be delighted to help explore how we can deliver this within your target timeframe.`,
              timestamp: new Date().toISOString(),
            },
          ],
          lastMessageAt: new Date().toISOString(),
        };

        set((state) => ({
          companies: [newCompany, ...state.companies],
          contacts: [newContact, ...state.contacts],
          leads: [newLead, ...state.leads],
          conversations: [newConversation, ...state.conversations],
        }));

        get().addNotification({
          type: 'hot_lead',
          title: `New lead created: ${leadInput.name} (${leadInput.companyName})`,
          description: `Direct intake recorded. Budget: ₹${leadInput.budget.toLocaleString('en-IN')}.`,
          linkRoute: `/app/leads/${newLeadId}`,
        });

        return newLeadId;
      },

      // Discovery Actions
      runDiscoveryQuery: async (_query) => {
        get().useCredits(20, 'Lead discovery');
        // Filter or generate realistic matches based on search query
        const existingOpps = get().discoveryOpportunities;
        return existingOpps;
      },

      toggleSaveDiscovery: (id) => {
        set((state) => ({
          discoveryOpportunities: state.discoveryOpportunities.map((o) =>
            o.id === id ? { ...o, status: o.status === 'saved' ? 'discovered' : 'saved' } : o
          ),
        }));
      },

      // Conversation Actions
      sendMessage: (conversationId, text, sender = 'human', intentDetected) => {
        const conv = get().conversations.find((c) => c.id === conversationId);
        const newMessage = {
          id: `msg-${Date.now()}`,
          conversationId,
          sender,
          senderName: sender === 'human' ? get().currentUser.name : conv?.leadName || 'Prospect',
          text,
          timestamp: new Date().toISOString(),
          intentDetected,
        };

        set((state) => ({
          conversations: state.conversations.map((c) => {
            if (c.id === conversationId) {
              return {
                ...c,
                messages: [...c.messages, newMessage],
                lastMessageAt: new Date().toISOString(),
              };
            }
            return c;
          }),
        }));
      },

      sendAIMessage: (conversationId, text, intentDetected = 'Sales Outreach', handoffRequired = false) => {
        const newMessage = {
          id: `msg-${Date.now()}`,
          conversationId,
          sender: 'ai' as const,
          senderName: 'CoEmple AI (Gemini)',
          text,
          timestamp: new Date().toISOString(),
          intentDetected,
        };

        set((state) => ({
          conversations: state.conversations.map((c) => {
            if (c.id === conversationId) {
              return {
                ...c,
                messages: [...c.messages, newMessage],
                lastMessageAt: new Date().toISOString(),
                handoffRequired: handoffRequired || c.handoffRequired,
              };
            }
            return c;
          }),
        }));
      },

      takeOverConversation: (conversationId) => {
        set((state) => {
          const conv = state.conversations.find((c) => c.id === conversationId);
          if (conv) {
            // Also notify and update related lead if any
            const lead = state.leads.find((l) => l.id === conv.leadId);
            if (lead) {
              get().updateLeadStage(lead.id, 'qualified');
            }
          }

          return {
            conversations: state.conversations.map((c) =>
              c.id === conversationId
                ? {
                  ...c,
                  aiActive: false,
                  handoffRequired: false,
                  status: 'active',
                }
                : c
            ),
          };
        });

        get().addNotification({
          type: 'hot_lead',
          title: 'Human handoff complete',
          description: 'You took over conversation control. AI automation paused.',
        });
      },

      toggleAIForConversation: (conversationId, active) => {
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === conversationId ? { ...c, aiActive: active } : c
          ),
        }));
      },

      // Proposal Actions
      createProposalForLead: (leadId, customParams = {}) => {
        const lead = get().leads.find((l) => l.id === leadId);
        const proposalId = `prop-${Date.now()}`;
        const newProposal: Proposal = {
          id: proposalId,
          leadId: leadId,
          companyName: lead?.company.name || 'Client Business',
          contactName: lead?.contact.name || 'Client Contact',
          title: customParams.title || `Digital Growth & Web Solution for ${lead?.company.name || 'Client'}`,
          status: 'draft',
          totalAmount: customParams.totalAmount || lead?.budgetMax || 75000,
          currency: 'INR',
          aiGenerated: true,
          humanReviewed: true,
          openedCount: 0,
          validUntil: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
          clientUnderstanding:
            lead?.requirement ||
            'Client requires modern web presence with streamlined payment and automated customer intake workflows.',
          scopeOfWork: [
            'Interactive responsive design tailored for brand identity',
            'Full-stack development with state-of-the-art framework',
            'Payment gateway & automated transactional messaging',
            'Deployment, SEO optimization, and 30-day warranty',
          ],
          deliverables: [
            {
              id: `del-${Date.now()}-1`,
              title: 'UI Prototype & Wireframes',
              description: 'Complete high-fidelity design prototypes.',
              estimatedDays: 7,
            },
            {
              id: `del-${Date.now()}-2`,
              title: 'Production Build & Integrations',
              description: 'Full code implementation and payment sync.',
              estimatedDays: 14,
            },
          ],
          milestones: [
            {
              id: `ms-${Date.now()}-1`,
              title: 'Project Kickoff (50%)',
              amount: (customParams.totalAmount || lead?.budgetMax || 75000) * 0.5,
              dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
              status: 'pending',
            },
            {
              id: `ms-${Date.now()}-2`,
              title: 'Final Delivery (50%)',
              amount: (customParams.totalAmount || lead?.budgetMax || 75000) * 0.5,
              dueDate: new Date(Date.now() + 25 * 86400000).toISOString().split('T')[0],
              status: 'pending',
            },
          ],
          termsAndConditions: [
            'Deliverables are deployed following initial milestone confirmation.',
            'Includes up to 2 rounds of design refinements.',
          ],
          nextSteps: ['Sign proposal agreement.', 'Schedule kickoff discovery call.'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          ...customParams,
        };

        set((state) => ({
          proposals: [newProposal, ...state.proposals],
        }));

        if (lead) {
          get().updateLeadStage(lead.id, 'proposal');
        }

        get().useCredits(15, 'Proposal generation');

        return newProposal;
      },

      updateProposal: (proposalId, updates) => {
        set((state) => ({
          proposals: state.proposals.map((p) =>
            p.id === proposalId ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        }));
      },

      sendProposalToClient: (proposalId) => {
        set((state) => ({
          proposals: state.proposals.map((p) =>
            p.id === proposalId
              ? {
                ...p,
                status: 'sent',
                sentAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              }
              : p
          ),
        }));

        const prop = get().proposals.find((p) => p.id === proposalId);
        if (prop) {
          get().addNotification({
            type: 'proposal_activity',
            title: `Proposal sent to ${prop.companyName}`,
            description: `Proposal worth ₹${new Intl.NumberFormat('en-IN').format(prop.totalAmount)} dispatched via email.`,
            linkRoute: `/app/proposals/${proposalId}`,
          });
        }
      },

      updateProposalStatus: (proposalId, status) => {
        set((state) => {
          const prop = state.proposals.find((p) => p.id === proposalId);
          if (prop && status === 'accepted') {
            // Move lead to won
            get().updateLeadStage(prop.leadId, 'won');
          }
          return {
            proposals: state.proposals.map((p) =>
              p.id === proposalId ? { ...p, status, updatedAt: new Date().toISOString() } : p
            ),
          };
        });
      },

      // Workforce & Recruitment Actions
      createJobRequirement: (req) => {
        const newJob: JobRequirement = {
          ...req,
          id: `job-${Date.now()}`,
          createdAt: new Date().toISOString(),
          applicantsCount: 0,
          shortlistedCount: 0,
        };

        set((state) => ({
          jobRequirements: [newJob, ...state.jobRequirements],
        }));

        get().addNotification({
          type: 'hiring_match',
          title: `Hiring requirement published: ${req.title}`,
          description: 'AI candidate search & screening initiated.',
          linkRoute: `/app/recruitment/${newJob.id}`,
        });
      },

      updateCandidateStatus: (candidateId, status) => {
        set((state) => ({
          candidates: state.candidates.map((c) =>
            c.id === candidateId ? { ...c, status } : c
          ),
        }));
      },

      reassignEmployeeWorkload: (fromEmpId, toEmpId, count) => {
        set((state) => {
          const fromEmp = state.employees.find((e) => e.id === fromEmpId);
          const toEmp = state.employees.find((e) => e.id === toEmpId);
          if (!fromEmp || !toEmp) return state;

          const updatedEmployees = state.employees.map((emp) => {
            if (emp.id === fromEmpId) {
              return {
                ...emp,
                assignedLeadsCount: Math.max(0, emp.assignedLeadsCount - count),
                workloadStatus: 'optimal' as const,
              };
            }
            if (emp.id === toEmpId) {
              return {
                ...emp,
                assignedLeadsCount: emp.assignedLeadsCount + count,
              };
            }
            return emp;
          });

          return { employees: updatedEmployees };
        });
      },

      // Notifications
      markNotificationRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        }));
      },

      markAllNotificationsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        }));
      },

      addNotification: (notif) => {
        const newNotif: NotificationItem = {
          ...notif,
          id: `notif-${Date.now()}`,
          read: false,
          timestamp: new Date().toISOString(),
        };
        set((state) => ({
          notifications: [newNotif, ...state.notifications],
        }));
      },

      // Billing & Credits
      useCredits: (amount, categoryName) => {
        const current = get().creditBalance;
        if (current.remaining < amount) return false;

        set((state) => {
          const newUsed = state.creditBalance.monthlyUsed + amount;
          const newRemaining = state.creditBalance.monthlyTotal - newUsed;
          const newPercentage = Number(((newUsed / state.creditBalance.monthlyTotal) * 100).toFixed(1));

          const updatedCategories = state.creditBalance.categories.map((cat) => {
            if (cat.category.toLowerCase().includes(categoryName.toLowerCase())) {
              return { ...cat, used: cat.used + amount };
            }
            return cat;
          });

          return {
            creditBalance: {
              ...state.creditBalance,
              monthlyUsed: newUsed,
              remaining: newRemaining,
              percentage: newPercentage,
              categories: updatedCategories,
            },
          };
        });
        return true;
      },

      topUpCredits: (amount) => {
        set((state) => ({
          creditBalance: {
            ...state.creditBalance,
            monthlyTotal: state.creditBalance.monthlyTotal + amount,
            remaining: state.creditBalance.remaining + amount,
          },
        }));
      },

      updateSubscription: (planId, cycle) => {
        const priceMap: Record<Subscription['planId'], number> = {
          starter: 499,
          growth: 999,
          business: 1999,
          custom: 4999,
        };

        const planNameMap: Record<Subscription['planId'], string> = {
          starter: 'Starter Plan',
          growth: 'Growth Plan',
          business: 'Business Growth Tier',
          custom: 'Enterprise Custom',
        };

        set((state) => ({
          subscription: {
            ...state.subscription,
            planId,
            planName: planNameMap[planId],
            priceINR: priceMap[planId],
            billingCycle: cycle,
          },
        }));
      },

      addReport: (reportInput) => {
        const newReport: Report = {
          id: `rep-${Date.now()}`,
          createdDate: new Date().toISOString(),
          ...reportInput,
        };

        set((state) => ({
          reports: [newReport, ...state.reports],
        }));

        get().addNotification({
          type: 'report_ready',
          title: `Report Ready: ${newReport.title}`,
          description: `Analysis completed and available for executive download.`,
          linkRoute: '/app/reports',
        });
      },

      restoreWorkspaceData: (incomingData: any) => {
        try {
          const payload = incomingData?.data || incomingData;
          if (!payload) return false;

          set((state) => ({
            ...state,
            ...(payload.currentUser && { currentUser: payload.currentUser }),
            ...(Array.isArray(payload.leads) && { leads: payload.leads }),
            ...(Array.isArray(payload.companies) && { companies: payload.companies }),
            ...(Array.isArray(payload.contacts) && { contacts: payload.contacts }),
            ...(Array.isArray(payload.conversations) && { conversations: payload.conversations }),
            ...(Array.isArray(payload.proposals) && { proposals: payload.proposals }),
            ...(Array.isArray(payload.employees) && { employees: payload.employees }),
            ...(Array.isArray(payload.reports) && { reports: payload.reports }),
            ...(payload.subscription && { subscription: payload.subscription }),
            ...(payload.creditBalance && { creditBalance: payload.creditBalance }),
          }));
          return true;
        } catch {
          return false;
        }
      },

      resetAllData: () => {
        set({
          currentUser: initialCurrentUser,
          companies: initialCompanies,
          contacts: initialContacts,
          leads: initialLeads,
          conversations: initialConversations,
          proposals: initialProposals,
          discoveryOpportunities: initialDiscoveryOpportunities,
          employees: initialEmployees,
          jobRequirements: initialJobRequirements,
          candidates: initialCandidates,
          reports: initialReports,
          aiInsights: initialAIInsights,
          notifications: initialNotifications,
          creditBalance: initialCreditBalance,
          subscription: initialSubscription,
          customGeminiApiKey: '',
        });
      },
    }),
    {
      name: 'coemple-storage-v1',
      partialize: (state) => ({
        currentUser: state.currentUser,
        companies: state.companies,
        contacts: state.contacts,
        leads: state.leads,
        conversations: state.conversations,
        proposals: state.proposals,
        discoveryOpportunities: state.discoveryOpportunities,
        employees: state.employees,
        jobRequirements: state.jobRequirements,
        candidates: state.candidates,
        reports: state.reports,
        notifications: state.notifications,
        creditBalance: state.creditBalance,
        subscription: state.subscription,
        customGeminiApiKey: state.customGeminiApiKey,
      }),
    }
  )
);
