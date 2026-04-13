// CV Builder Types - Shared across all templates

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  website: string;
  photo: string | null;
  title?: string; // Job title (e.g., "Développeur Full-Stack")
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
}

export interface Language {
  id: string;
  name: string;
  level: string; // "Natif", "Professionnel", "Intermédiaire", "Débutant"
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url?: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: Array<{
    id: string;
    title: string;
    subtitle?: string;
    description?: string;
    date?: string;
  }>;
}

export interface CVData {
  personalInfo: PersonalInfo;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  languages: Language[];
  certifications: Certification[];
  projects: Project[];
  customSections: CustomSection[];
}

export interface CVCustomization {
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  fontSize: number; // in pt
  lineSpacing: number;
  showPhoto: boolean;
  showSkillBars: boolean;
}

export interface CVTemplateProps {
  data: CVData;
  customization: CVCustomization;
  scale?: number; // For preview zoom
  className?: string;
}

// Template metadata
export interface TemplateInfo {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: 'professional' | 'creative' | 'minimal' | 'modern' | 'executive' | 'ats-friendly';
  isPremium: boolean;
  thumbnail: string;
  features: string[];
}

// Available templates
export const TEMPLATES: TemplateInfo[] = [
  {
    id: 'modern',
    name: 'Modern',
    slug: 'modern',
    description: 'Design épuré et contemporain avec une mise en page à deux colonnes',
    category: 'modern',
    isPremium: false,
    thumbnail: '/templates/modern.png',
    features: ['Deux colonnes', 'Photo de profil', 'Barres de compétences', 'Icônes'],
  },
  {
    id: 'classic',
    name: 'Classique',
    slug: 'classic',
    description: 'Format traditionnel apprécié des recruteurs, sobre et professionnel',
    category: 'professional',
    isPremium: false,
    thumbnail: '/templates/classic.png',
    features: ['Une colonne', 'Format standard', 'Sans photo', 'ATS-friendly'],
  },
  {
    id: 'creative',
    name: 'Créatif',
    slug: 'creative',
    description: 'Design audacieux pour les métiers créatifs et artistiques',
    category: 'creative',
    isPremium: true,
    thumbnail: '/templates/creative.png',
    features: ['Design unique', 'Couleurs personnalisables', 'Photo de profil', 'Timeline'],
  },
  {
    id: 'minimal',
    name: 'Minimal',
    slug: 'minimal',
    description: 'Simplicité et élégance pour mettre en avant le contenu',
    category: 'minimal',
    isPremium: false,
    thumbnail: '/templates/minimal.png',
    features: ['Très épuré', 'Sans icônes', 'ATS-optimisé', 'Facile à lire'],
  },
  {
    id: 'executive',
    name: 'Executive',
    slug: 'executive',
    description: 'Format premium pour les postes de direction et cadres supérieurs',
    category: 'executive',
    isPremium: true,
    thumbnail: '/templates/executive.png',
    features: ['Design premium', 'Photo de profil', 'Section leadership', 'Élégant'],
  },
  {
    id: 'ats-pro',
    name: 'ATS Pro',
    slug: 'ats-pro',
    description: 'Optimisé pour passer les systèmes de tri automatique (ATS)',
    category: 'ats-friendly',
    isPremium: false,
    thumbnail: '/templates/ats-pro.png',
    features: ['100% ATS compatible', 'Format standard', 'Mots-clés optimisés', 'Sans graphiques'],
  },
];

// Helper functions
export const formatDate = (date: string, format: 'short' | 'long' = 'short'): string => {
  if (!date) return '';

  const [year, month] = date.split('-');
  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  if (format === 'long') {
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  }

  return `${month}/${year}`;
};

export const getSkillLevelLabel = (level: number): string => {
  const labels = ['Débutant', 'Basique', 'Intermédiaire', 'Avancé', 'Expert'];
  return labels[level - 1] || 'Intermédiaire';
};

export const getSkillLevelPercent = (level: number): number => {
  return (level / 5) * 100;
};
