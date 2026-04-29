import { create } from 'zustand';

interface Submission {
  id: string;
  drugName: string;
  indication: string;
  drugClass: string;
  targetMarket: string;
  status: 'DRAFT' | 'IN_REVIEW' | 'APPROVED' | 'SUBMITTED';
  complianceScore: number;
}

interface SubmissionState {
  activeSubmission: Submission | null;
  setActiveSubmission: (sub: Submission | null) => void;
}

export const useSubmissionStore = create<SubmissionState>((set) => ({
  activeSubmission: null,
  setActiveSubmission: (sub) => set({ activeSubmission: sub }),
}));
