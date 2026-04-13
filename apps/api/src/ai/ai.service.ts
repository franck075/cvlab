import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SYSTEM_PROMPTS, USER_PROMPTS, formatCVForAnalysis } from './prompts';

interface GeminiResponse {
  candidates: Array<{
    content: { parts: Array<{ text: string }> };
  }>;
  usageMetadata?: { totalTokenCount: number };
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly provider: string;
  private readonly apiKey: string;
  private readonly isSimulation: boolean;

  constructor(private readonly config: ConfigService) {
    this.provider = config.get<string>('AI_PROVIDER', 'simulation');
    this.apiKey = config.get<string>('GOOGLE_GENERATIVE_AI_KEY', '');
    this.isSimulation =
      config.get<boolean>('AI_SIMULATION_MODE', false) ||
      this.provider === 'simulation' ||
      !this.apiKey;
  }

  private async callGemini(prompt: string, systemPrompt: string): Promise<{ text: string; tokens: number }> {
    const model = 'gemini-1.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${this.apiKey}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${systemPrompt}\n\n${prompt}` }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
    }

    const data: GeminiResponse = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Invalid Gemini response');

    return { text, tokens: data.usageMetadata?.totalTokenCount ?? 0 };
  }

  private parseJSON<T>(text: string): T {
    const jsonStr = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    try {
      return JSON.parse(jsonStr) as T;
    } catch {
      const match = jsonStr.match(/\{[\s\S]*\}/);
      if (match) return JSON.parse(match[0]) as T;
      throw new Error('Could not parse JSON from AI response');
    }
  }

  async improveSummary(content: string, context?: { jobTitle?: string }) {
    if (this.isSimulation) {
      return {
        improved: `[Simulation] Version améliorée de: "${content.substring(0, 50)}..."`,
        suggestions: ['Quantifiez vos réalisations', 'Ajoutez des mots-clés du secteur'],
      };
    }
    const prompt = USER_PROMPTS.improveSummary(content, context);
    const { text } = await this.callGemini(prompt, SYSTEM_PROMPTS.cvImprover);
    return { improved: text.trim(), suggestions: ['Continuez à quantifier vos réalisations'] };
  }

  async improveExperience(content: string, context?: { jobTitle?: string }) {
    if (this.isSimulation) {
      return {
        improved: `[Simulation] Expérience améliorée:\n• Géré une équipe de 5 personnes\n• Augmenté les ventes de 25%`,
        suggestions: ['Utilisez des verbes d\'action'],
      };
    }
    const prompt = USER_PROMPTS.improveExperience(content, context);
    const { text } = await this.callGemini(prompt, SYSTEM_PROMPTS.cvImprover);
    return { improved: text.trim(), suggestions: [] };
  }

  async analyzeCV(cv: {
    summary?: string;
    experiences: Array<{ title: string; company: string; description: string }>;
    skills: Array<{ name: string }>;
    education: Array<{ degree: string; school: string }>;
  }, jobDescription?: string) {
    if (this.isSimulation) {
      return {
        overallScore: 72,
        atsScore: 68,
        strengths: ['Bonne structure', 'Compétences pertinentes'],
        weaknesses: ['Manque de quantification', 'Résumé trop court'],
        recommendations: ['Ajoutez des chiffres', 'Développez votre résumé'],
        keywords: { found: ['JavaScript', 'React'], missing: ['TypeScript', 'Node.js'] },
        redFlags: [],
      };
    }
    const cvText = formatCVForAnalysis(cv);
    const prompt = USER_PROMPTS.analyzeCV(cvText, jobDescription);
    const { text } = await this.callGemini(prompt, SYSTEM_PROMPTS.cvAnalyzer);
    return this.parseJSON(text);
  }

  async generateCoverLetter(data: {
    name: string;
    jobTitle: string;
    company: string;
    summary: string;
    skills: string[];
    tone?: string;
  }) {
    if (this.isSimulation) {
      return {
        content: `[Simulation] Lettre de motivation pour ${data.name} - ${data.jobTitle} chez ${data.company}.\n\nMadame, Monsieur...`,
        wordCount: 280,
      };
    }
    const prompt = USER_PROMPTS.generateCoverLetter(
      data.name, data.jobTitle, data.company, data.summary, data.skills, data.tone ?? 'professional',
    );
    const { text } = await this.callGemini(prompt, SYSTEM_PROMPTS.coverLetterWriter);
    return { content: text.trim(), wordCount: text.split(/\s+/).length };
  }

  async prepareInterview(data: { jobTitle: string; company: string; jobDescription?: string }) {
    if (this.isSimulation) {
      return {
        commonQuestions: [
          { question: 'Présentez-vous', tips: 'Soyez concis', sampleAnswer: 'Je suis...' },
        ],
        technicalQuestions: [
          { question: 'Question technique', topic: data.jobTitle, difficulty: 'medium' },
        ],
        questionsToAsk: ['Quelle est la culture d\'équipe ?'],
        keyPoints: ['Ponctualité', 'Préparation'],
        doAndDont: { do: ['Être confiant'], dont: ['Critiquer l\'ancien employeur'] },
      };
    }
    const prompt = USER_PROMPTS.prepareInterview(data.jobTitle, data.company, data.jobDescription);
    const { text } = await this.callGemini(prompt, SYSTEM_PROMPTS.interviewPrep);
    return this.parseJSON(text);
  }
}
