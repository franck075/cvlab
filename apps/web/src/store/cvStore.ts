import { create } from "zustand";
import { persist } from "zustand/middleware";

// Types pour les données du CV
export interface CVPersonalInfo {
  fullName: string;
  title?: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  website?: string;
  photo?: string;
}

export interface CVExperience {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
}

export interface CVEducation {
  id: string;
  degree: string;
  school: string;
  location?: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface CVSkill {
  id: string;
  name: string;
  level: number;
}

export interface CVLanguage {
  id: string;
  name: string;
  level: string;
}

export interface CVCertification {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  url?: string;
}

export interface CVProject {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url?: string;
}

export interface CVCustomSectionItem {
  id: string;
  title: string;
  description?: string;
}

export interface CVCustomSection {
  id: string;
  title: string;
  items: CVCustomSectionItem[];
}

// Données complètes d'un CV
export interface CVData {
  personalInfo: CVPersonalInfo;
  summary: string;
  experiences: CVExperience[];
  education: CVEducation[];
  skills: CVSkill[];
  languages: CVLanguage[];
  certifications: CVCertification[];
  projects: CVProject[];
  customSections: CVCustomSection[];
}

// CV importé avec toutes ses données
export interface ImportedCV {
  id: string;
  title: string;
  updatedAt: string;
  isImported: boolean;
  fileName?: string;
  fileType?: string;
  // Données du CV après analyse
  cvData?: CVData;
  // Score ATS après analyse
  atsScore?: number;
  // Indique si le CV a été analysé
  isAnalyzed?: boolean;
}

interface CVStore {
  importedCVs: ImportedCV[];
  addImportedCV: (cv: ImportedCV) => void;
  updateImportedCV: (id: string, updates: Partial<ImportedCV>) => void;
  removeImportedCV: (id: string) => void;
  clearImportedCVs: () => void;
  getImportedCV: (id: string) => ImportedCV | undefined;
}

export const useCVStore = create<CVStore>()(
  persist(
    (set, get) => ({
      importedCVs: [],
      addImportedCV: (cv) =>
        set((state) => ({
          importedCVs: [...state.importedCVs, cv],
        })),
      updateImportedCV: (id, updates) =>
        set((state) => ({
          importedCVs: state.importedCVs.map((cv) =>
            cv.id === id ? { ...cv, ...updates } : cv
          ),
        })),
      removeImportedCV: (id) =>
        set((state) => ({
          importedCVs: state.importedCVs.filter((cv) => cv.id !== id),
        })),
      clearImportedCVs: () => set({ importedCVs: [] }),
      getImportedCV: (id) => get().importedCVs.find((cv) => cv.id === id),
    }),
    {
      name: "cvlab-imported-cvs",
    }
  )
);
