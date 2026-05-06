import { create } from 'zustand';

export interface ProfileData {
  id: string;
  fullName: string;
  headline: string;
  profileImage: string | null;
  about: string;
  experience: any[];
  skills: any[];
  score: number;
  visibility: {
    atsScore: number;
    recruiterScore: number;
  };
  recommendations: {
    priority: string;
    type: string;
    title: string;
    description: string;
    original?: string;
    suggestion?: string;
  }[];
  analytics: {
    totalViews: number;
    uniqueViews: number;
    activeNow: number;
    avgSessionDuration: number;
    engagementScore: number;
    dailyStats: { date: string; views: number; unique: number }[];
  };
}

interface AnalysisState {
  isAnalyzing: boolean;
  jobId: string | null;
  progress: number;
  currentStep: string;
  result: ProfileData | null;
  error: string | null;
  startAnalysis: (url: string) => Promise<void>;
  pollStatus: (jobId: string) => void;
  reset: () => void;
}

export const useAnalysisStore = create<AnalysisState>((set, get) => ({
  isAnalyzing: false,
  jobId: null,
  progress: 0,
  currentStep: '',
  result: null,
  error: null,

  startAnalysis: async (url: string) => {
    set({ 
      isAnalyzing: true, 
      progress: 10, 
      currentStep: 'Initializing secure scraper...', 
      error: null,
      result: null // Clear previous result
    });
    
    try {
      const res = await fetch('/api/analyze/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Failed to start analysis');
      
      set({ jobId: data.jobId, progress: 30, currentStep: 'Extracting profile data...' });
      
      get().pollStatus(data.jobId);
      
    } catch (err: any) {
      set({ isAnalyzing: false, error: err.message });
    }
  },

  pollStatus: (jobId: string) => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/analyze/status/${jobId}`);
        const data = await res.json();
        
        if (data.status === 'COMPLETED') {
          clearInterval(interval);
          set({ 
            isAnalyzing: false, 
            progress: 100, 
            currentStep: 'Analysis Complete!',
            result: data.result 
          });
        } else if (data.status === 'FAILED') {
          clearInterval(interval);
          set({ isAnalyzing: false, error: data.error || 'Analysis failed on the server.' });
        } else {
          set({ progress: data.progress, currentStep: data.stepName });
        }
      } catch (err) {
        // Silently handle polling network errors
      }
    }, 2000);
  },

  reset: () => set({ isAnalyzing: false, jobId: null, progress: 0, currentStep: '', result: null, error: null }),
}));
