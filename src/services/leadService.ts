import { useAppStore } from '../stores/useAppStore';
import { Lead, LeadStage } from '../types';

export const leadService = {
  async getLeads(): Promise<Lead[]> {
    return useAppStore.getState().leads;
  },

  async getLeadById(id: string): Promise<Lead | undefined> {
    return useAppStore.getState().leads.find((l) => l.id === id);
  },

  async updateLeadStatus(id: string, stage: LeadStage): Promise<void> {
    useAppStore.getState().updateLeadStage(id, stage);
  },

  async assignLead(id: string, employeeId: string): Promise<void> {
    useAppStore.getState().assignLead(id, employeeId);
  },

  async updateLead(id: string, updates: Partial<Lead>): Promise<void> {
    useAppStore.getState().updateLeadDetails(id, updates);
  },
};
