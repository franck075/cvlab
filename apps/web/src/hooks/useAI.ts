"use client";

import { useState, useCallback } from "react";

// Types from API responses
interface ImprovementResult {
  original: string;
  improved: string;
  suggestions: string[];
  keywords: string[];
  score?: number;
}

interface AnalysisResult {
  overallScore: number;
  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  keywords: { found: string[]; missing: string[] };
  redFlags: string[];
}

interface CoverLetterResult {
  content: string;
  keyPoints: string[];
  wordCount: number;
}

interface InterviewPrepResult {
  commonQuestions: Array<{
    question: string;
    tips: string;
    sampleAnswer?: string;
  }>;
  technicalQuestions: Array<{
    question: string;
    topic: string;
    difficulty: string;
  }>;
  questionsToAsk: string[];
  keyPoints: string[];
}

interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  creditsUsed?: number;
  creditsRemaining?: number;
  provider?: string;
}

interface UseAIReturn<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  creditsUsed: number | null;
  creditsRemaining: number | null;
  execute: (...args: unknown[]) => Promise<T | null>;
  reset: () => void;
}

function useAIBase<T>(): UseAIReturn<T> & {
  setData: (data: T | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCreditsUsed: (credits: number | null) => void;
  setCreditsRemaining: (credits: number | null) => void;
} {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [creditsUsed, setCreditsUsed] = useState<number | null>(null);
  const [creditsRemaining, setCreditsRemaining] = useState<number | null>(null);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setCreditsUsed(null);
    setCreditsRemaining(null);
  }, []);

  return {
    data,
    isLoading,
    error,
    creditsUsed,
    creditsRemaining,
    execute: async () => null,
    reset,
    setData,
    setLoading,
    setError,
    setCreditsUsed,
    setCreditsRemaining,
  };
}

// Hook for improving CV content
export function useImproveContent() {
  const base = useAIBase<ImprovementResult>();
  const { setData, setLoading, setError, setCreditsUsed, setCreditsRemaining } = base;

  const execute = useCallback(
    async (
      type: "summary" | "experience" | "skill" | "cover_letter",
      content: string,
      context?: { jobTitle?: string; industry?: string }
    ): Promise<ImprovementResult | null> => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/ai/improve", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type, content, context }),
        });

        const result: APIResponse<ImprovementResult> = await response.json();

        if (!response.ok || !result.success) {
          setError(result.error || "Erreur lors de l'amélioration");
          return null;
        }

        setData(result.data!);
        setCreditsUsed(result.creditsUsed || null);
        setCreditsRemaining(result.creditsRemaining || null);
        return result.data!;
      } catch (err) {
        setError("Erreur de connexion. Veuillez réessayer.");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [setData, setLoading, setError, setCreditsUsed, setCreditsRemaining]
  );

  return { ...base, execute };
}

// Hook for analyzing CV
export function useAnalyzeCV() {
  const base = useAIBase<AnalysisResult>();
  const { setData, setLoading, setError, setCreditsUsed, setCreditsRemaining } = base;

  const execute = useCallback(
    async (
      cv: {
        summary?: string;
        experiences: Array<{ title: string; company: string; description: string }>;
        skills: Array<{ name: string }>;
        education: Array<{ degree: string; school: string }>;
      },
      options?: { builtCvId?: string; jobDescription?: string; targetRole?: string }
    ): Promise<AnalysisResult | null> => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/ai/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cv, ...options }),
        });

        const result: APIResponse<AnalysisResult> = await response.json();

        if (!response.ok || !result.success) {
          setError(result.error || "Erreur lors de l'analyse");
          return null;
        }

        setData(result.data!);
        setCreditsUsed(result.creditsUsed || null);
        setCreditsRemaining(result.creditsRemaining || null);
        return result.data!;
      } catch (err) {
        setError("Erreur de connexion. Veuillez réessayer.");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [setData, setLoading, setError, setCreditsUsed, setCreditsRemaining]
  );

  return { ...base, execute };
}

// Hook for generating cover letter
export function useGenerateCoverLetter() {
  const base = useAIBase<CoverLetterResult>();
  const { setData, setLoading, setError, setCreditsUsed, setCreditsRemaining } = base;

  const execute = useCallback(
    async (
      cv: {
        name: string;
        title?: string;
        summary?: string;
        experiences: Array<{ title: string; company: string; description: string }>;
        skills: string[];
      },
      job: {
        title: string;
        company: string;
        description?: string;
      },
      options?: { tone?: "formal" | "professional" | "friendly" | "creative"; saveLetter?: boolean }
    ): Promise<CoverLetterResult | null> => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/ai/cover-letter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cv, job, ...options }),
        });

        const result: APIResponse<CoverLetterResult> = await response.json();

        if (!response.ok || !result.success) {
          setError(result.error || "Erreur lors de la génération");
          return null;
        }

        setData(result.data!);
        setCreditsUsed(result.creditsUsed || null);
        setCreditsRemaining(result.creditsRemaining || null);
        return result.data!;
      } catch (err) {
        setError("Erreur de connexion. Veuillez réessayer.");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [setData, setLoading, setError, setCreditsUsed, setCreditsRemaining]
  );

  return { ...base, execute };
}

// Hook for interview preparation
export function usePrepareInterview() {
  const base = useAIBase<InterviewPrepResult>();
  const { setData, setLoading, setError, setCreditsUsed, setCreditsRemaining } = base;

  const execute = useCallback(
    async (
      jobTitle: string,
      company: string,
      options?: {
        jobDescription?: string;
        interviewDate?: string;
        interviewType?: "technical" | "behavioral" | "mixed";
        cv?: {
          summary?: string;
          experiences: Array<{ title: string; company: string }>;
          skills: string[];
        };
        savePreparation?: boolean;
      }
    ): Promise<InterviewPrepResult | null> => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/ai/interview-prep", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ jobTitle, company, ...options }),
        });

        const result: APIResponse<InterviewPrepResult> = await response.json();

        if (!response.ok || !result.success) {
          setError(result.error || "Erreur lors de la préparation");
          return null;
        }

        setData(result.data!);
        setCreditsUsed(result.creditsUsed || null);
        setCreditsRemaining(result.creditsRemaining || null);
        return result.data!;
      } catch (err) {
        setError("Erreur de connexion. Veuillez réessayer.");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [setData, setLoading, setError, setCreditsUsed, setCreditsRemaining]
  );

  return { ...base, execute };
}
