import { useAppStore } from '../stores/useAppStore';
import { Candidate, JobRequirement } from '../types';

export const candidateService = {
  async getJobRequirements(): Promise<JobRequirement[]> {
    return useAppStore.getState().jobRequirements;
  },

  async getJobById(id: string): Promise<JobRequirement | undefined> {
    return useAppStore.getState().jobRequirements.find((j) => j.id === id);
  },

  async getCandidatesByJobId(jobId: string): Promise<Candidate[]> {
    return useAppStore.getState().candidates.filter((c) => c.jobId === jobId);
  },

  async getCandidateById(id: string): Promise<Candidate | undefined> {
    return useAppStore.getState().candidates.find((c) => c.id === id);
  },

  async createJob(req: Omit<JobRequirement, 'id' | 'createdAt' | 'applicantsCount' | 'shortlistedCount'>): Promise<void> {
    useAppStore.getState().createJobRequirement(req);
  },

  async updateCandidateStatus(id: string, status: Candidate['status']): Promise<void> {
    useAppStore.getState().updateCandidateStatus(id, status);
  },
};
