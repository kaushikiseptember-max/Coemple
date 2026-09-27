import { useAppStore } from '../stores/useAppStore';
import { Report } from '../types';

export const reportService = {
  async getReports(): Promise<Report[]> {
    return useAppStore.getState().reports;
  },

  async getReportById(id: string): Promise<Report | undefined> {
    return useAppStore.getState().reports.find((r) => r.id === id);
  },
};
