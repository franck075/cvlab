import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface CVData {
  skills: string[];
  experiences: Array<{ title: string; company: string; description?: string }>;
  education: Array<{ degree: string; school: string; field?: string }>;
  summary?: string;
  title?: string;
}

interface MatchResult {
  score: number;
  breakdown: { skills: number; experience: number; education: number; keywords: number };
  strengths: string[];
  gaps: string[];
}

@Injectable()
export class MatchingService {
  constructor(private readonly prisma: PrismaService) {}

  matchCVToJob(cv: CVData, job: { title: string; description: string; skills: string[]; experienceLevel?: string }): MatchResult {
    const skillsScore = this.calculateSkillsMatch(cv.skills, job.skills);
    const experienceScore = this.calculateExperienceMatch(cv.experiences, job.experienceLevel);
    const educationScore = cv.education.length > 0 ? 75 : 50;
    const keywordsScore = this.calculateKeywordsMatch(cv, job);

    const score = Math.round(
      skillsScore * 0.35 + experienceScore * 0.25 + educationScore * 0.15 + keywordsScore * 0.25,
    );

    const strengths: string[] = [];
    const gaps: string[] = [];

    if (skillsScore >= 80) strengths.push('Excellente correspondance des compétences');
    else if (skillsScore < 50) gaps.push('Plusieurs compétences clés manquantes');

    if (experienceScore >= 80) strengths.push('Niveau d\'expérience adapté');
    else if (experienceScore < 50) gaps.push('Expérience insuffisante pour ce poste');

    if (keywordsScore >= 70) strengths.push('Profil adapté au vocabulaire du secteur');

    return { score, breakdown: { skills: Math.round(skillsScore), experience: Math.round(experienceScore), education: Math.round(educationScore), keywords: Math.round(keywordsScore) }, strengths, gaps };
  }

  private calculateSkillsMatch(cvSkills: string[], jobSkills: string[]): number {
    if (jobSkills.length === 0) return 70;
    const normalizedJob = jobSkills.map((s) => s.toLowerCase().trim());
    const normalizedCV = cvSkills.map((s) => s.toLowerCase().trim());
    const matched = normalizedJob.filter((js) =>
      normalizedCV.some((cs) => cs.includes(js) || js.includes(cs)),
    ).length;
    const ratio = matched / normalizedJob.length;
    if (ratio >= 0.8) return 95;
    if (ratio >= 0.6) return 80;
    if (ratio >= 0.4) return 60;
    return ratio * 100;
  }

  private calculateExperienceMatch(experiences: CVData['experiences'], expectedLevel?: string): number {
    const totalYears = experiences.length * 2;
    const levelMap: Record<string, number> = { JUNIOR: 1, CONFIRMED: 3, SENIOR: 5, EXPERT: 8 };
    const expected = levelMap[expectedLevel ?? 'CONFIRMED'] ?? 3;
    if (totalYears >= expected) return 100;
    if (totalYears >= expected - 1) return 80;
    if (totalYears >= expected - 2) return 60;
    return 40;
  }

  private calculateKeywordsMatch(cv: CVData, job: { title: string; description: string }): number {
    const jobWords = `${job.title} ${job.description}`.toLowerCase().split(/\W+/).filter((w) => w.length > 3);
    const cvText = `${cv.title ?? ''} ${cv.summary ?? ''} ${cv.experiences.map((e) => `${e.title} ${e.description ?? ''}`).join(' ')}`.toLowerCase();
    if (jobWords.length === 0) return 70;
    const found = jobWords.filter((w) => cvText.includes(w)).length;
    return Math.min(100, (found / jobWords.length) * 150);
  }

  async matchBatch(cv: CVData, jobIds: string[]) {
    const jobs = await this.prisma.jobOffer.findMany({
      where: { id: { in: jobIds }, isActive: true },
    });
    return jobs.map((job) => ({
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      ...this.matchCVToJob(cv, {
        title: job.title,
        description: job.description,
        skills: (job.skills ?? []) as string[],
        experienceLevel: job.experienceLevel ?? undefined,
      }),
    }));
  }
}
