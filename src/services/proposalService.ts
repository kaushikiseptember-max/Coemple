import { useAppStore } from '../stores/useAppStore';
import { Proposal } from '../types';

export const proposalService = {
  async getProposals(): Promise<Proposal[]> {
    return useAppStore.getState().proposals;
  },

  async getProposalById(id: string): Promise<Proposal | undefined> {
    return useAppStore.getState().proposals.find((p) => p.id === id);
  },

  async getProposalByLeadId(leadId: string): Promise<Proposal | undefined> {
    return useAppStore.getState().proposals.find((p) => p.leadId === leadId);
  },

  async createProposal(leadId: string, customParams?: Partial<Proposal>): Promise<Proposal> {
    return useAppStore.getState().createProposalForLead(leadId, customParams);
  },

  async updateProposal(id: string, updates: Partial<Proposal>): Promise<void> {
    useAppStore.getState().updateProposal(id, updates);
  },

  async sendProposal(id: string): Promise<void> {
    useAppStore.getState().sendProposalToClient(id);
  },

  async updateStatus(id: string, status: Proposal['status']): Promise<void> {
    useAppStore.getState().updateProposalStatus(id, status);
  },
};
