// Types for PDF Generation

export interface PDFGenerationOptions {
  format?: "A4" | "Letter";
  margin?: {
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
  };
  printBackground?: boolean;
  scale?: number;
  preferCSSPageSize?: boolean;
}

export interface PDFGenerationResult {
  success: boolean;
  data?: Buffer;
  filename?: string;
  error?: string;
}

export interface CVPDFData {
  id: string;
  title: string;
  templateId: string;
  personalInfo: {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    linkedin?: string;
    website?: string;
    photo?: string;
  };
  summary?: string;
  experiences: {
    title: string;
    company: string;
    location?: string;
    startDate?: string;
    endDate?: string;
    current?: boolean;
    description?: string;
    achievements?: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    field?: string;
    location?: string;
    graduationDate?: string;
    description?: string;
  }[];
  skills: {
    name: string;
    level?: string;
    category?: string;
  }[];
  languages: {
    name: string;
    level: string;
  }[];
  certifications: {
    name: string;
    issuer?: string;
    date?: string;
    url?: string;
  }[];
  projects?: {
    name: string;
    description?: string;
    url?: string;
    technologies?: string[];
  }[];
  customSections?: {
    title: string;
    items: {
      title?: string;
      subtitle?: string;
      description?: string;
    }[];
  }[];
  // Styling
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  fontSize: number;
  lineSpacing: number;
}
