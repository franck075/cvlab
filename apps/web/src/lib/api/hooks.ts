'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './client';

// ============================================================
// Types (matching NestJS responses)
// ============================================================

export interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  avatar: string | null;
  role: string;
  credits: number;
  phone: string | null;
  emailVerified: string | null;
  createdAt: string;
}

export interface CreditBalance {
  credits: number;
}

export interface CreditHistoryItem {
  id: string;
  amount: number;
  balance: number;
  type: string;
  description: string;
  createdAt: string;
}

export interface CVItem {
  id: string;
  title: string;
  templateId: string;
  updatedAt: string;
  template?: { name: string; slug: string; category: string };
}

export interface CVTemplate {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category: string;
  isPremium: boolean;
  thumbnail: string | null;
}

export interface JobOffer {
  id: string;
  title: string;
  company: string;
  companyLogo: string | null;
  description: string;
  locationCity: string | null;
  locationCountry: string;
  isRemote: boolean;
  contractType: string | null;
  experienceLevel: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  skills: string[];
  isFeatured: boolean;
  createdAt: string;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreditPack {
  id: string;
  name: string;
  credits: number;
  amount: number;
  currency: string;
}

export interface MatchResult {
  score: number;
  breakdown: { skills: number; experience: number; education: number; keywords: number };
  strengths: string[];
  gaps: string[];
}

// ============================================================
// Query keys
// ============================================================

export const queryKeys = {
  me: ['me'] as const,
  credits: ['credits'] as const,
  creditHistory: (page: number) => ['creditHistory', page] as const,
  cvs: ['cvs'] as const,
  cv: (id: string) => ['cv', id] as const,
  templates: ['templates'] as const,
  template: (slug: string) => ['template', slug] as const,
  jobs: (params?: Record<string, unknown>) => ['jobs', params] as const,
  job: (id: string) => ['job', id] as const,
  packs: ['packs'] as const,
};

// ============================================================
// Users / Auth
// ============================================================

export function useMe() {
  return useQuery({
    queryKey: queryKeys.me,
    queryFn: () => api.get<UserProfile>('/users/me'),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

export function useCredits() {
  return useQuery({
    queryKey: queryKeys.credits,
    queryFn: () => api.get<CreditBalance>('/users/me/credits'),
    staleTime: 30 * 1000,
  });
}

export function useCreditHistory(page = 1) {
  return useQuery({
    queryKey: queryKeys.creditHistory(page),
    queryFn: () => api.get<PaginatedResult<CreditHistoryItem>>('/users/me/credits/history', { page }),
  });
}

export function useUpdateProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { name?: string; phone?: string }) =>
      api.patch<UserProfile>('/users/me', data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.me });
    },
  });
}

// ============================================================
// CVs
// ============================================================

export function useCvs() {
  return useQuery({
    queryKey: queryKeys.cvs,
    queryFn: () => api.get<CVItem[]>('/cv'),
  });
}

export function useCv(id: string) {
  return useQuery({
    queryKey: queryKeys.cv(id),
    queryFn: () => api.get<CVItem>(`/cv/${id}`),
    enabled: !!id,
  });
}

export function useCreateCv() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { title: string; templateId: string; personalInfo?: Record<string, unknown>; summary?: string }) =>
      api.post<CVItem>('/cv', data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.cvs });
    },
  });
}

export function useUpdateCv() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string } & Record<string, unknown>) =>
      api.patch<CVItem>(`/cv/${id}`, data),
    onSuccess: (_, variables) => {
      qc.invalidateQueries({ queryKey: queryKeys.cv(variables.id) });
      qc.invalidateQueries({ queryKey: queryKeys.cvs });
    },
  });
}

export function useDeleteCv() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete<void>(`/cv/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.cvs });
    },
  });
}

// ============================================================
// Templates
// ============================================================

export function useTemplates() {
  return useQuery({
    queryKey: queryKeys.templates,
    queryFn: () => api.get<CVTemplate[]>('/cv/templates'),
    staleTime: 60 * 60 * 1000, // 1h (rarely changes)
  });
}

// ============================================================
// Jobs
// ============================================================

export function useJobs(params?: {
  page?: number;
  limit?: number;
  search?: string;
  city?: string;
  contractType?: string;
  experienceLevel?: string;
}) {
  return useQuery({
    queryKey: queryKeys.jobs(params),
    queryFn: () => api.get<PaginatedResult<JobOffer>>('/jobs', params as Record<string, string | number>),
  });
}

export function useJob(id: string) {
  return useQuery({
    queryKey: queryKeys.job(id),
    queryFn: () => api.get<JobOffer>(`/jobs/${id}`),
    enabled: !!id,
  });
}

// ============================================================
// AI
// ============================================================

export function useImproveAI() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { type: 'summary' | 'experience'; content: string; context?: { jobTitle?: string } }) => {
      const endpoint = data.type === 'summary' ? '/ai/improve/summary' : '/ai/improve/experience';
      return api.post<{ improved: string; suggestions: string[] }>(endpoint, {
        content: data.content,
        context: data.context,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.credits });
    },
  });
}

export function useAnalyzeCV() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      cv: {
        summary?: string;
        experiences: Array<{ title: string; company: string; description: string }>;
        skills: Array<{ name: string }>;
        education: Array<{ degree: string; school: string }>;
      };
      jobDescription?: string;
    }) => api.post<Record<string, unknown>>('/ai/analyze', data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.credits });
    },
  });
}

export function useGenerateCoverLetter() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      name: string;
      jobTitle: string;
      company: string;
      summary: string;
      skills: string[];
      tone?: string;
    }) => api.post<{ content: string; wordCount: number }>('/ai/cover-letter', data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.credits });
    },
  });
}

export function usePrepareInterview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { jobTitle: string; company: string; jobDescription?: string }) =>
      api.post<Record<string, unknown>>('/ai/interview-prep', data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.credits });
    },
  });
}

// ============================================================
// Matching
// ============================================================

export function useMatch() {
  return useMutation({
    mutationFn: (data: {
      cv: { skills: string[]; experiences: Array<{ title: string; company: string; description?: string }>; education: Array<{ degree: string; school: string }>; summary?: string; title?: string };
      job: { title: string; description: string; skills: string[]; experienceLevel?: string };
    }) => api.post<MatchResult>('/matching', data),
  });
}

// ============================================================
// Payment
// ============================================================

export function usePacks() {
  return useQuery({
    queryKey: queryKeys.packs,
    queryFn: () => api.get<CreditPack[]>('/payment/packs'),
    staleTime: 60 * 60 * 1000,
  });
}

export function useInitializePayment() {
  return useMutation({
    mutationFn: (packId: string) =>
      api.post<{ gatewayId: string; paymentUrl: string; mode: string }>('/payment/initialize', { packId }),
  });
}
