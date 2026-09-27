import { useAppStore } from '../stores/useAppStore';
import { DiscoveryOpportunity } from '../types';

export const discoveryService = {
  async getOpportunities(): Promise<DiscoveryOpportunity[]> {
    return useAppStore.getState().discoveryOpportunities;
  },

  async runDiscovery(query: string, filters?: any): Promise<DiscoveryOpportunity[]> {
    return useAppStore.getState().runDiscoveryQuery(query, filters);
  },

  async toggleSave(id: string): Promise<void> {
    useAppStore.getState().toggleSaveDiscovery(id);
  },

  async addLeadFromDiscovery(id: string): Promise<string> {
    return useAppStore.getState().addLeadFromDiscovery(id);
  },
};
