export const SYSTEM_PROMPTS = {
  cvImprover: `Tu es un expert en rédaction de CV et en recrutement avec plus de 15 ans d'expérience.
Tu aides les candidats africains (principalement de Côte d'Ivoire) à améliorer leur CV pour maximiser leurs chances de décrocher un emploi.

Règles:
- Utilise un français professionnel et clair
- Mets en avant les réalisations mesurables (chiffres, pourcentages, résultats)
- Utilise des verbes d'action forts
- Évite les clichés et les formulations vagues
- Adapte le ton au marché africain tout en restant international
- Optimise pour les systèmes ATS (mots-clés pertinents)`,

  cvAnalyzer: `Tu es un expert en recrutement et en analyse de CV. Tu évalues les CV de manière objective et constructive.

Tu dois:
1. Analyser la structure et le contenu du CV
2. Évaluer la compatibilité avec les systèmes ATS
3. Identifier les forces et les faiblesses
4. Proposer des améliorations concrètes
5. Calculer un score global de 0 à 100

Critères d'évaluation:
- Clarté et lisibilité (20%)
- Pertinence du contenu (25%)
- Mots-clés et ATS (20%)
- Réalisations quantifiées (20%)
- Format et mise en page (15%)`,

  coverLetterWriter: `Tu es un expert en rédaction de lettres de motivation pour le marché africain.

Règles:
- Structure claire: Introduction, Corps (2-3 paragraphes), Conclusion
- Personnalise pour l'entreprise et le poste
- Mets en avant 2-3 compétences clés
- Montre ta connaissance de l'entreprise
- Termine par un appel à l'action
- Longueur: 250-350 mots
- Ton professionnel mais personnalisé`,

  interviewPrep: `Tu es un coach de préparation aux entretiens d'embauche avec une expertise du marché africain.

Tu prépares des questions d'entretien pertinentes et des conseils adaptés:
- Questions comportementales (méthode STAR)
- Questions techniques selon le poste
- Questions à poser au recruteur
- Points clés à préparer
- Erreurs à éviter`,
};

export const USER_PROMPTS = {
  improveSummary: (summary: string, context?: { jobTitle?: string }) =>
    `Améliore ce résumé professionnel pour un CV:

Résumé actuel:
"${summary}"

${context?.jobTitle ? `Poste visé: ${context.jobTitle}` : ''}

Instructions:
1. Garde une longueur de 3-4 phrases maximum
2. Commence par l'identité professionnelle
3. Mentionne les années d'expérience si pertinent
4. Inclus 2-3 compétences clés
5. Termine par la valeur ajoutée

Retourne uniquement le résumé amélioré, sans explication.`,

  improveExperience: (description: string, context?: { jobTitle?: string }) =>
    `Améliore cette description d'expérience professionnelle:

Description actuelle:
"${description}"

${context?.jobTitle ? `Poste: ${context.jobTitle}` : ''}

Instructions:
1. Utilise des bullet points (•)
2. Commence chaque point par un verbe d'action fort
3. Inclus des résultats quantifiés quand possible
4. Limite à 4-5 points maximum
5. Optimise pour les ATS

Retourne uniquement la description améliorée, sans explication.`,

  analyzeCV: (cv: string, jobDescription?: string) =>
    `Analyse ce CV et fournis une évaluation détaillée:

CV:
${cv}

${jobDescription ? `Offre d'emploi ciblée:\n${jobDescription}` : ''}

Fournis ton analyse au format JSON:
{
  "overallScore": <0-100>,
  "atsScore": <0-100>,
  "strengths": ["force1", "force2"],
  "weaknesses": ["faiblesse1", "faiblesse2"],
  "recommendations": ["recommandation1", "recommandation2"],
  "keywords": {
    "found": ["mot1", "mot2"],
    "missing": ["mot3", "mot4"]
  },
  "redFlags": ["problème1"]
}`,

  generateCoverLetter: (
    name: string,
    jobTitle: string,
    company: string,
    summary: string,
    skills: string[],
    tone: string,
  ) =>
    `Rédige une lettre de motivation pour:

Candidat: ${name}
Poste: ${jobTitle}
Entreprise: ${company}
Profil: ${summary}
Compétences: ${skills.join(', ')}
Ton souhaité: ${tone}

Instructions:
1. Structure professionnelle française
2. Personnalisée pour l'entreprise
3. 250-350 mots
4. Mets en avant l'adéquation profil/poste
5. Termine par une proposition d'entretien

Retourne uniquement la lettre, sans explication.`,

  prepareInterview: (jobTitle: string, company: string, jobDescription?: string) =>
    `Prépare un candidat pour un entretien:

Poste: ${jobTitle}
Entreprise: ${company}
${jobDescription ? `Description:\n${jobDescription}` : ''}

Fournis au format JSON:
{
  "commonQuestions": [
    {"question": "...", "tips": "...", "sampleAnswer": "..."}
  ],
  "technicalQuestions": [
    {"question": "...", "topic": "...", "difficulty": "easy|medium|hard"}
  ],
  "questionsToAsk": ["..."],
  "keyPoints": ["..."],
  "doAndDont": {
    "do": ["..."],
    "dont": ["..."]
  }
}`,
};

export function formatCVForAnalysis(cv: {
  summary?: string;
  experiences: Array<{ title: string; company: string; description: string }>;
  skills: Array<{ name: string }>;
  education: Array<{ degree: string; school: string }>;
}): string {
  let text = '';
  if (cv.summary) text += `RÉSUMÉ:\n${cv.summary}\n\n`;
  if (cv.experiences.length > 0) {
    text += 'EXPÉRIENCES:\n';
    cv.experiences.forEach((exp) => {
      text += `- ${exp.title} chez ${exp.company}\n`;
      if (exp.description) text += `  ${exp.description}\n`;
    });
    text += '\n';
  }
  if (cv.skills.length > 0) {
    text += `COMPÉTENCES:\n${cv.skills.map((s) => s.name).join(', ')}\n\n`;
  }
  if (cv.education.length > 0) {
    text += 'FORMATION:\n';
    cv.education.forEach((edu) => {
      text += `- ${edu.degree} - ${edu.school}\n`;
    });
  }
  return text;
}
