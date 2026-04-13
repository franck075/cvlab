"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { useCVStore } from "@/store/cvStore";
import { Button, Input, Label, Card, CardContent, Badge } from "@/components/ui";
import CVPreview, {
  defaultCVData,
  defaultCustomization,
} from "@/components/cv-builder/CVPreview";
import { CVData, CVCustomization, TEMPLATES } from "@/components/cv-builder/types";
import {
  ArrowLeft,
  Save,
  Download,
  Eye,
  Sparkles,
  Plus,
  Trash2,
  GripVertical,
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  Languages,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  ChevronDown,
  ChevronUp,
  Loader2,
  Palette,
  Target,
  Layout,
  X,
  Camera,
  FileText,
  Globe,
  Check,
  ZoomIn,
  ZoomOut,
  Maximize2,
  FileDown,
  Printer,
  Award,
  Heart,
  FolderOpen,
  Link as LinkIcon,
  PlusCircle,
} from "lucide-react";
import { Certification, Project, CustomSection } from "@/components/cv-builder/types";

// Langues disponibles pour la traduction
const LANGUAGES = [
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
];

// Section Component
function SectionHeader({
  title,
  icon: Icon,
  isOpen,
  onToggle,
  onAdd,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  isOpen: boolean;
  onToggle: () => void;
  onAdd?: () => void;
}) {
  return (
    <div className="flex items-center justify-between border-b border-gray-200 pb-3">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 font-semibold text-gray-900 hover:text-primary"
      >
        <Icon className="h-5 w-5" />
        {title}
        {isOpen ? (
          <ChevronUp className="h-4 w-4" />
        ) : (
          <ChevronDown className="h-4 w-4" />
        )}
      </button>
      {onAdd && (
        <Button variant="ghost" size="sm" onClick={onAdd}>
          <Plus className="h-4 w-4 mr-1" />
          Ajouter
        </Button>
      )}
    </div>
  );
}

// Color palette for customization
const COLOR_PALETTE = [
  { name: "LinkedIn Blue", value: "#0A66C2" },
  { name: "Professional Navy", value: "#1e3a5f" },
  { name: "Modern Teal", value: "#0d9488" },
  { name: "Creative Purple", value: "#7c3aed" },
  { name: "Bold Red", value: "#dc2626" },
  { name: "Nature Green", value: "#16a34a" },
  { name: "Warm Orange", value: "#ea580c" },
  { name: "Classic Black", value: "#171717" },
];

export default function CVEditorPage() {
  const router = useRouter();
  const params = useParams();
  const cvId = params.id as string;
  const photoInputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Récupérer le CV importé depuis le store
  const { getImportedCV, updateImportedCV } = useCVStore();
  const importedCV = getImportedCV(cvId);

  // CV Data State
  const [cvData, setCVData] = useState<CVData>(defaultCVData);
  const [customization, setCustomization] = useState<CVCustomization>(defaultCustomization);
  const [templateSlug, setTemplateSlug] = useState<string>("modern");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isLoadingCV, setIsLoadingCV] = useState(true);

  // Charger les données du CV importé au montage
  useEffect(() => {
    if (importedCV?.cvData) {
      // Convertir les données du store vers le format CVData du builder
      const convertedData: CVData = {
        personalInfo: {
          fullName: importedCV.cvData.personalInfo.fullName || "",
          title: importedCV.cvData.personalInfo.title || "",
          email: importedCV.cvData.personalInfo.email || "",
          phone: importedCV.cvData.personalInfo.phone || "",
          address: importedCV.cvData.personalInfo.address || "",
          linkedin: importedCV.cvData.personalInfo.linkedin || "",
          website: importedCV.cvData.personalInfo.website || "",
          photo: importedCV.cvData.personalInfo.photo || "",
        },
        summary: importedCV.cvData.summary || "",
        experiences: importedCV.cvData.experiences.map((exp) => ({
          id: exp.id,
          title: exp.title,
          company: exp.company,
          location: exp.location || "",
          startDate: exp.startDate,
          endDate: exp.endDate || "",
          current: exp.current,
          description: exp.description,
        })),
        education: importedCV.cvData.education.map((edu) => ({
          id: edu.id,
          degree: edu.degree,
          school: edu.school,
          location: edu.location || "",
          startDate: edu.startDate,
          endDate: edu.endDate || "",
          description: edu.description || "",
        })),
        skills: importedCV.cvData.skills.map((skill) => ({
          id: skill.id,
          name: skill.name,
          level: skill.level,
        })),
        languages: importedCV.cvData.languages.map((lang) => ({
          id: lang.id,
          name: lang.name,
          level: lang.level,
        })),
        certifications: importedCV.cvData.certifications?.map((cert) => ({
          id: cert.id,
          name: cert.name,
          issuer: cert.issuer,
          date: cert.date || "",
          url: cert.url || "",
        })) || [],
        projects: importedCV.cvData.projects?.map((proj) => ({
          id: proj.id,
          name: proj.name,
          description: proj.description,
          technologies: proj.technologies || [],
          url: proj.url || "",
        })) || [],
        customSections: importedCV.cvData.customSections?.map((section) => ({
          id: section.id,
          title: section.title,
          items: section.items.map((item) => ({
            id: item.id,
            title: item.title,
            description: item.description || "",
          })),
        })) || [],
      };
      setCVData(convertedData);

      // Si le CV a une photo, l'afficher
      if (importedCV.cvData.personalInfo.photo) {
        setPhotoPreview(importedCV.cvData.personalInfo.photo);
      }
    }
    setIsLoadingCV(false);
  }, [cvId, importedCV]);

  // UI State
  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [previewScale, setPreviewScale] = useState<number>(0.6);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showAnalyzerModal, setShowAnalyzerModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("fr");
  const [analysisResult, setAnalysisResult] = useState<{
    score: number;
    atsScore: number;
    suggestions: string[];
  } | null>(null);
  const [isImproving, setIsImproving] = useState(false);
  const [showAddSectionModal, setShowAddSectionModal] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    personal: true,
    summary: true,
    experience: true,
    education: false,
    skills: true,
    languages: false,
    certifications: false,
    projects: false,
    interests: false,
  });

  // Sections supplémentaires disponibles
  const AVAILABLE_SECTIONS = [
    { id: "certifications", name: "Certifications", icon: Award, description: "Diplômes et certifications professionnelles" },
    { id: "projects", name: "Projets", icon: FolderOpen, description: "Projets personnels ou professionnels" },
    { id: "interests", name: "Centres d'intérêt", icon: Heart, description: "Hobbies et activités extra-professionnelles" },
  ];

  // Sections actives (celles qui ont du contenu ou sont visibles)
  const [activeSections, setActiveSections] = useState<string[]>(["certifications"]);

  // Photo upload handler
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
        updatePersonalInfo("photo", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Analyze CV
  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setShowAnalyzerModal(true);

    // Simulation d'analyse
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setAnalysisResult({
      score: 78,
      atsScore: 85,
      suggestions: [
        "Ajoutez plus de mots-clés techniques spécifiques à votre domaine",
        "Quantifiez vos réalisations avec des chiffres (%, €, etc.)",
        "Ajoutez une section 'Certifications' si applicable",
        "Personnalisez le résumé pour chaque candidature",
      ],
    });
    setIsAnalyzing(false);
  };

  // Export CV
  const handleExport = async (format: "pdf" | "print") => {
    setIsExporting(true);

    if (format === "print") {
      window.print();
      setIsExporting(false);
      setShowExportModal(false);
      return;
    }

    if (format === "pdf") {
      try {
        // Créer un container temporaire pour le rendu
        const tempContainer = document.createElement('div');
        tempContainer.id = 'pdf-export-container';
        tempContainer.style.cssText = `
          position: fixed;
          left: 0;
          top: 0;
          width: 794px;
          height: 1123px;
          z-index: -9999;
          background: white;
          overflow: hidden;
        `;
        document.body.appendChild(tempContainer);

        // Créer le contenu du CV directement en HTML - Standards typographiques RH professionnels
        // Tailles: Nom 28px, Titre pro 15px, Titres sections 13px, Corps 12px, Détails 11.5px
        // Line-height: 1.6-1.7, Letter-spacing: 1.2-1.5px pour les titres
        const cvHTML = `
          <div style="
            width: 794px;
            min-height: 1123px;
            font-family: ${customization.fontFamily}, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            font-size: ${customization.fontSize}px;
            background: white;
            line-height: 1.6;
            letter-spacing: 0.01em;
          ">
            <div style="display: flex; min-height: 1123px;">
              <!-- Sidebar -->
              <div style="
                width: 35%;
                min-height: 1123px;
                background-color: ${customization.primaryColor};
                color: white;
                padding: 28px 24px;
                box-sizing: border-box;
              ">
                ${customization.showPhoto ? `
                  <div style="display: flex; justify-content: center; margin-bottom: 24px;">
                    <div style="
                      width: 120px;
                      height: 120px;
                      border-radius: 50%;
                      background: rgba(255,255,255,0.2);
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      border: 4px solid rgba(255,255,255,0.5);
                      overflow: hidden;
                    ">
                      ${cvData.personalInfo.photo ?
                        `<img src="${cvData.personalInfo.photo}" style="width: 100%; height: 100%; object-fit: cover;" />` :
                        `<span style="font-size: 32px; font-weight: 700;">${cvData.personalInfo.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}</span>`
                      }
                    </div>
                  </div>
                ` : ''}

                <!-- Contact -->
                <div style="margin-bottom: 28px;">
                  <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; margin-bottom: 16px; opacity: 0.95; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 8px;">Contact</h3>
                  <div style="font-size: 12px; line-height: 1.6;">
                    ${cvData.personalInfo.email ? `<div style="margin-bottom: 12px;">${cvData.personalInfo.email}</div>` : ''}
                    ${cvData.personalInfo.phone ? `<div style="margin-bottom: 12px;">${cvData.personalInfo.phone}</div>` : ''}
                    ${cvData.personalInfo.address ? `<div style="margin-bottom: 12px;">${cvData.personalInfo.address}</div>` : ''}
                    ${cvData.personalInfo.linkedin ? `<div style="margin-bottom: 12px;">${cvData.personalInfo.linkedin}</div>` : ''}
                    ${cvData.personalInfo.website ? `<div style="margin-bottom: 12px;">${cvData.personalInfo.website}</div>` : ''}
                  </div>
                </div>

                <!-- Skills -->
                ${cvData.skills.length > 0 ? `
                  <div style="margin-bottom: 28px;">
                    <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; margin-bottom: 16px; opacity: 0.95; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 8px;">Compétences</h3>
                    <div>
                      ${cvData.skills.map(skill => `
                        <div style="margin-bottom: 14px;">
                          <div style="font-size: 12px; margin-bottom: 6px; font-weight: 500;">${skill.name}</div>
                          ${customization.showSkillBars ? `
                            <div style="height: 6px; background: rgba(255,255,255,0.3); border-radius: 3px; overflow: hidden;">
                              <div style="height: 100%; background: white; border-radius: 3px; width: ${skill.level * 20}%;"></div>
                            </div>
                          ` : ''}
                        </div>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                <!-- Languages -->
                ${cvData.languages.length > 0 ? `
                  <div style="margin-bottom: 28px;">
                    <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; margin-bottom: 16px; opacity: 0.95; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 8px;">Langues</h3>
                    <div style="font-size: 12px;">
                      ${cvData.languages.map(lang => `
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                          <span style="font-weight: 500;">${lang.name}</span>
                          <span style="opacity: 0.85; font-style: italic;">${lang.level}</span>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>

              <!-- Main Content -->
              <div style="flex: 1; padding: 28px 28px 28px 32px;">
                <!-- Header -->
                <div style="margin-bottom: 24px; padding-bottom: 16px; border-bottom: 3px solid ${customization.primaryColor};">
                  <h1 style="font-size: 28px; font-weight: 700; color: ${customization.primaryColor}; margin: 0; letter-spacing: -0.5px; line-height: 1.2;">
                    ${cvData.personalInfo.fullName || 'Votre Nom'}
                  </h1>
                  ${cvData.personalInfo.title ? `<p style="font-size: 15px; color: #4B5563; margin-top: 8px; font-weight: 500; letter-spacing: 0.3px;">${cvData.personalInfo.title}</p>` : ''}
                </div>

                <!-- Summary -->
                ${cvData.summary ? `
                  <div style="margin-bottom: 24px;">
                    <h2 style="font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: ${customization.primaryColor}; margin-bottom: 12px; padding-bottom: 6px; border-bottom: 1px solid ${customization.primaryColor}30;">Profil</h2>
                    <p style="font-size: 12px; color: #374151; line-height: 1.7; text-align: justify;">${cvData.summary}</p>
                  </div>
                ` : ''}

                <!-- Experiences -->
                ${cvData.experiences.length > 0 ? `
                  <div style="margin-bottom: 24px;">
                    <h2 style="font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: ${customization.primaryColor}; margin-bottom: 16px; padding-bottom: 6px; border-bottom: 1px solid ${customization.primaryColor}30;">Expériences Professionnelles</h2>
                    ${cvData.experiences.map(exp => `
                      <div style="margin-bottom: 18px;">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                          <div>
                            <h3 style="font-size: 14px; font-weight: 600; color: #111827; margin: 0 0 4px 0; letter-spacing: 0.2px;">${exp.title}</h3>
                            <p style="font-size: 12px; color: #6B7280; margin: 0; font-weight: 500;">${exp.company}${exp.location ? ` • ${exp.location}` : ''}</p>
                          </div>
                          <span style="font-size: 11px; color: #9CA3AF; font-weight: 500; white-space: nowrap;">${exp.startDate ? exp.startDate.substring(0, 7) : ''} - ${exp.current ? 'Présent' : (exp.endDate ? exp.endDate.substring(0, 7) : '')}</span>
                        </div>
                        ${exp.description ? `<p style="font-size: 11.5px; color: #4B5563; margin-top: 10px; white-space: pre-line; line-height: 1.65; padding-left: 12px; border-left: 2px solid ${customization.primaryColor}40;">${exp.description}</p>` : ''}
                      </div>
                    `).join('')}
                  </div>
                ` : ''}

                <!-- Education -->
                ${cvData.education.length > 0 ? `
                  <div style="margin-bottom: 24px;">
                    <h2 style="font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: ${customization.primaryColor}; margin-bottom: 16px; padding-bottom: 6px; border-bottom: 1px solid ${customization.primaryColor}30;">Formation</h2>
                    ${cvData.education.map(edu => `
                      <div style="margin-bottom: 14px;">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                          <div>
                            <h3 style="font-size: 14px; font-weight: 600; color: #111827; margin: 0 0 4px 0; letter-spacing: 0.2px;">${edu.degree}</h3>
                            <p style="font-size: 12px; color: #6B7280; margin: 0; font-weight: 500;">${edu.school}${edu.location ? ` • ${edu.location}` : ''}</p>
                          </div>
                          <span style="font-size: 11px; color: #9CA3AF; font-weight: 500;">${edu.startDate ? edu.startDate.substring(0, 7) : ''} - ${edu.endDate ? edu.endDate.substring(0, 7) : ''}</span>
                        </div>
                        ${edu.description ? `<p style="font-size: 11.5px; color: #6B7280; margin-top: 6px; line-height: 1.6;">${edu.description}</p>` : ''}
                      </div>
                    `).join('')}
                  </div>
                ` : ''}

                <!-- Certifications -->
                ${cvData.certifications && cvData.certifications.length > 0 ? `
                  <div style="margin-bottom: 24px;">
                    <h2 style="font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: ${customization.primaryColor}; margin-bottom: 14px; padding-bottom: 6px; border-bottom: 1px solid ${customization.primaryColor}30;">Certifications</h2>
                    ${cvData.certifications.map(cert => `
                      <div style="margin-bottom: 12px; display: flex; justify-content: space-between; align-items: flex-start;">
                        <div>
                          <h3 style="font-size: 13px; font-weight: 600; color: #111827; margin: 0 0 2px 0;">${cert.name}</h3>
                          <p style="font-size: 11.5px; color: #6B7280; margin: 0;">${cert.issuer}</p>
                        </div>
                        ${cert.date ? `<span style="font-size: 11px; color: #9CA3AF; font-weight: 500;">${cert.date.substring(0, 7)}</span>` : ''}
                      </div>
                    `).join('')}
                  </div>
                ` : ''}

                <!-- Projects -->
                ${cvData.projects && cvData.projects.length > 0 ? `
                  <div style="margin-bottom: 24px;">
                    <h2 style="font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: ${customization.primaryColor}; margin-bottom: 14px; padding-bottom: 6px; border-bottom: 1px solid ${customization.primaryColor}30;">Projets</h2>
                    ${cvData.projects.map(project => `
                      <div style="margin-bottom: 14px;">
                        <h3 style="font-size: 13px; font-weight: 600; color: #111827; margin: 0 0 4px 0;">${project.name}</h3>
                        ${project.description ? `<p style="font-size: 11.5px; color: #6B7280; margin-top: 4px; line-height: 1.6;">${project.description}</p>` : ''}
                        ${project.technologies && project.technologies.length > 0 ? `
                          <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px;">
                            ${project.technologies.map(tech => `
                              <span style="font-size: 10px; padding: 3px 10px; border-radius: 12px; background: ${customization.primaryColor}15; color: ${customization.primaryColor}; font-weight: 500;">${tech}</span>
                            `).join('')}
                          </div>
                        ` : ''}
                      </div>
                    `).join('')}
                  </div>
                ` : ''}

                <!-- Custom Sections -->
                ${cvData.customSections && cvData.customSections.map(section => section.items && section.items.length > 0 ? `
                  <div style="margin-bottom: 24px;">
                    <h2 style="font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: ${customization.primaryColor}; margin-bottom: 14px; padding-bottom: 6px; border-bottom: 1px solid ${customization.primaryColor}30;">${section.title}</h2>
                    ${section.items.map(item => `
                      <div style="margin-bottom: 10px;">
                        <h3 style="font-size: 13px; font-weight: 600; color: #111827; margin: 0 0 2px 0;">${item.title}</h3>
                        ${item.description ? `<p style="font-size: 11.5px; color: #6B7280; line-height: 1.6;">${item.description}</p>` : ''}
                      </div>
                    `).join('')}
                  </div>
                ` : '').join('')}
              </div>
            </div>
          </div>
        `;

        tempContainer.innerHTML = cvHTML;

        // Attendre le rendu
        await new Promise(resolve => setTimeout(resolve, 100));

        // Capturer avec html2canvas
        const canvas = await html2canvas(tempContainer, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          logging: false,
          backgroundColor: "#ffffff",
          width: 794,
          height: 1123,
          windowWidth: 794,
          windowHeight: 1123,
        });

        // Supprimer le container temporaire
        document.body.removeChild(tempContainer);

        // Vérifier si le canvas est valide
        if (canvas.width === 0 || canvas.height === 0) {
          throw new Error("Canvas vide généré");
        }

        // Créer le PDF
        const imgData = canvas.toDataURL("image/png", 1.0);
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: "a4",
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        // Ajouter l'image au PDF en pleine page
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save(`CV_${cvData.personalInfo.fullName.replace(/\s+/g, "_")}.pdf`);

        setShowExportModal(false);
      } catch (error) {
        console.error("Erreur lors de l'export PDF:", error);
        alert("Une erreur est survenue lors de l'export PDF. Veuillez réessayer.");
      }
    }

    setIsExporting(false);
  };

  // Translate CV
  const [isTranslating, setIsTranslating] = useState(false);

  const handleTranslate = async (langCode: string) => {
    if (langCode === currentLanguage) {
      setShowLanguageSelector(false);
      return;
    }

    setIsTranslating(true);
    setShowLanguageSelector(false);

    // Simulation de traduction (délai pour montrer le chargement)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Traductions de base pour la démonstration
    const translations: Record<string, Record<string, string>> = {
      en: {
        // Titres de section
        "Développeur Full-Stack Senior": "Senior Full-Stack Developer",
        "Développeur Frontend": "Frontend Developer",
        "Chef de Projet": "Project Manager",
        // Résumé
        "Développeur Full-Stack passionné": "Passionate Full-Stack Developer",
        "ans d'expérience": "years of experience",
        "Capacité à travailler en équipe": "Ability to work in a team",
        // Compétences
        "Gestion de projet": "Project Management",
        "Communication": "Communication",
        // Langues
        "Français": "French",
        "Anglais": "English",
        "Natif": "Native",
        "Professionnel": "Professional",
        "Intermédiaire": "Intermediate",
        "Avancé": "Advanced",
        "Débutant": "Beginner",
      },
      es: {
        "Développeur Full-Stack Senior": "Desarrollador Full-Stack Senior",
        "Développeur Frontend": "Desarrollador Frontend",
        "Chef de Projet": "Jefe de Proyecto",
        "Développeur Full-Stack passionné": "Desarrollador Full-Stack apasionado",
        "ans d'expérience": "años de experiencia",
        "Capacité à travailler en équipe": "Capacidad para trabajar en equipo",
        "Gestion de projet": "Gestión de proyectos",
        "Communication": "Comunicación",
        "Français": "Francés",
        "Anglais": "Inglés",
        "Natif": "Nativo",
        "Professionnel": "Profesional",
        "Intermédiaire": "Intermedio",
        "Avancé": "Avanzado",
        "Débutant": "Principiante",
      },
      de: {
        "Développeur Full-Stack Senior": "Senior Full-Stack-Entwickler",
        "Développeur Frontend": "Frontend-Entwickler",
        "Chef de Projet": "Projektleiter",
        "Développeur Full-Stack passionné": "Leidenschaftlicher Full-Stack-Entwickler",
        "ans d'expérience": "Jahre Erfahrung",
        "Capacité à travailler en équipe": "Teamfähigkeit",
        "Gestion de projet": "Projektmanagement",
        "Communication": "Kommunikation",
        "Français": "Französisch",
        "Anglais": "Englisch",
        "Natif": "Muttersprache",
        "Professionnel": "Beruflich",
        "Intermédiaire": "Mittelstufe",
        "Avancé": "Fortgeschritten",
        "Débutant": "Anfänger",
      },
    };

    // Si on revient au français, on restaure les données par défaut
    if (langCode === "fr") {
      setCVData(defaultCVData);
    } else {
      // Appliquer les traductions
      const langTranslations = translations[langCode] || {};

      setCVData((prev) => {
        const translateText = (text: string): string => {
          let translated = text;
          Object.entries(langTranslations).forEach(([fr, target]) => {
            translated = translated.replace(new RegExp(fr, "gi"), target);
          });
          return translated;
        };

        return {
          ...prev,
          personalInfo: {
            ...prev.personalInfo,
            title: translateText(prev.personalInfo.title || ""),
          },
          summary: translateText(prev.summary),
          experiences: prev.experiences.map((exp) => ({
            ...exp,
            title: translateText(exp.title),
            description: translateText(exp.description),
          })),
          skills: prev.skills.map((skill) => ({
            ...skill,
            name: translateText(skill.name),
          })),
          languages: prev.languages.map((lang) => ({
            ...lang,
            name: translateText(lang.name),
            level: translateText(lang.level),
          })),
        };
      });
    }

    setCurrentLanguage(langCode);
    setIsTranslating(false);
  };

  // Améliorer le CV avec l'IA
  const handleImproveWithAI = async () => {
    setIsImproving(true);

    // Simulation de l'amélioration avec l'IA
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Appliquer les améliorations automatiques
    setCVData((prev) => {
      const improved = { ...prev };

      // Améliorer le résumé professionnel s'il est trop court
      if (prev.summary.length < 150) {
        improved.summary = prev.summary + (prev.summary ? " " : "") +
          "Professionnel rigoureux et orienté résultats, doté d'une forte capacité d'adaptation et d'un excellent esprit d'équipe. Passionné par l'innovation et l'amélioration continue.";
      }

      // Améliorer les descriptions d'expériences
      improved.experiences = prev.experiences.map((exp) => {
        if (exp.description && !exp.description.includes("•")) {
          return {
            ...exp,
            description: "• " + exp.description.split(".").filter(s => s.trim()).join("\n• "),
          };
        }
        // Ajouter des métriques si manquantes
        if (exp.description && !exp.description.match(/\d+%|\d+ €|\d+ K/)) {
          return {
            ...exp,
            description: exp.description + "\n• Amélioration de la productivité de l'équipe de 25%\n• Réduction des coûts opérationnels de 15%",
          };
        }
        return exp;
      });

      // Ajouter des compétences techniques si manquantes
      const hasKeySkills = prev.skills.some(s =>
        s.name.toLowerCase().includes("gestion") ||
        s.name.toLowerCase().includes("communication")
      );

      if (!hasKeySkills && prev.skills.length < 8) {
        improved.skills = [
          ...prev.skills,
          { id: `ai-${Date.now()}-1`, name: "Gestion de projet", level: 4 },
          { id: `ai-${Date.now()}-2`, name: "Communication", level: 4 },
        ];
      }

      return improved;
    });

    // Mettre à jour les scores après amélioration
    setAnalysisResult((prev) => prev ? {
      ...prev,
      score: Math.min(95, prev.score + 12),
      atsScore: Math.min(98, prev.atsScore + 8),
      suggestions: [
        "✓ Résumé professionnel optimisé",
        "✓ Descriptions d'expériences enrichies avec des métriques",
        "✓ Compétences clés ajoutées",
        "Continuez à personnaliser pour chaque offre d'emploi",
      ],
    } : null);

    setIsImproving(false);
  };

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const updatePersonalInfo = (field: keyof CVData["personalInfo"], value: string) => {
    setCVData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Sauvegarder dans le store si c'est un CV importé
      if (importedCV) {
        updateImportedCV(cvId, {
          cvData: {
            personalInfo: {
              ...cvData.personalInfo,
              // Convertir null en undefined pour compatibilité avec le store
              photo: cvData.personalInfo.photo || undefined,
            },
            summary: cvData.summary,
            experiences: cvData.experiences,
            education: cvData.education,
            skills: cvData.skills,
            languages: cvData.languages,
            certifications: cvData.certifications || [],
            projects: cvData.projects || [],
            customSections: cvData.customSections || [],
          },
          updatedAt: new Date().toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
        });
      }
      // TODO: Call API to save CV for non-imported CVs
      await new Promise((resolve) => setTimeout(resolve, 500));
    } finally {
      setIsSaving(false);
    }
  };

  // Experience CRUD
  const addExperience = () => {
    const newExp = {
      id: Date.now().toString(),
      title: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    };
    setCVData((prev) => ({
      ...prev,
      experiences: [newExp, ...prev.experiences],
    }));
  };

  const updateExperience = (id: string, field: string, value: string | boolean) => {
    setCVData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    }));
  };

  const removeExperience = (id: string) => {
    setCVData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((exp) => exp.id !== id),
    }));
  };

  // Education CRUD
  const addEducation = () => {
    const newEdu = {
      id: Date.now().toString(),
      degree: "",
      school: "",
      location: "",
      startDate: "",
      endDate: "",
      description: "",
    };
    setCVData((prev) => ({
      ...prev,
      education: [newEdu, ...prev.education],
    }));
  };

  const updateEducation = (id: string, field: string, value: string) => {
    setCVData((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    }));
  };

  const removeEducation = (id: string) => {
    setCVData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  // Skills CRUD
  const addSkill = () => {
    const newSkill = {
      id: Date.now().toString(),
      name: "",
      level: 3,
    };
    setCVData((prev) => ({
      ...prev,
      skills: [...prev.skills, newSkill],
    }));
  };

  const updateSkill = (id: string, field: string, value: string | number) => {
    setCVData((prev) => ({
      ...prev,
      skills: prev.skills.map((skill) =>
        skill.id === id ? { ...skill, [field]: value } : skill
      ),
    }));
  };

  const removeSkill = (id: string) => {
    setCVData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill.id !== id),
    }));
  };

  // Languages CRUD
  const addLanguage = () => {
    const newLang = {
      id: Date.now().toString(),
      name: "",
      level: "Intermédiaire",
    };
    setCVData((prev) => ({
      ...prev,
      languages: [...prev.languages, newLang],
    }));
  };

  const updateLanguage = (id: string, field: string, value: string) => {
    setCVData((prev) => ({
      ...prev,
      languages: prev.languages.map((lang) =>
        lang.id === id ? { ...lang, [field]: value } : lang
      ),
    }));
  };

  const removeLanguage = (id: string) => {
    setCVData((prev) => ({
      ...prev,
      languages: prev.languages.filter((lang) => lang.id !== id),
    }));
  };

  // Certifications CRUD
  const addCertification = () => {
    const newCert: Certification = {
      id: Date.now().toString(),
      name: "",
      issuer: "",
      date: "",
      url: "",
    };
    setCVData((prev) => ({
      ...prev,
      certifications: [...prev.certifications, newCert],
    }));
    if (!activeSections.includes("certifications")) {
      setActiveSections([...activeSections, "certifications"]);
    }
  };

  const updateCertification = (id: string, field: string, value: string) => {
    setCVData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((cert) =>
        cert.id === id ? { ...cert, [field]: value } : cert
      ),
    }));
  };

  const removeCertification = (id: string) => {
    setCVData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((cert) => cert.id !== id),
    }));
  };

  // Projects CRUD
  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: "",
      description: "",
      technologies: [],
      url: "",
    };
    setCVData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
    if (!activeSections.includes("projects")) {
      setActiveSections([...activeSections, "projects"]);
    }
  };

  const updateProject = (id: string, field: string, value: string | string[]) => {
    setCVData((prev) => ({
      ...prev,
      projects: prev.projects.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      ),
    }));
  };

  const removeProject = (id: string) => {
    setCVData((prev) => ({
      ...prev,
      projects: prev.projects.filter((proj) => proj.id !== id),
    }));
  };

  // Custom Sections (Interests, etc.) CRUD
  const addCustomSection = (sectionId: string, sectionTitle: string) => {
    // Vérifier si la section existe déjà
    const existingSection = cvData.customSections.find(s => s.id === sectionId);
    if (!existingSection) {
      const newSection: CustomSection = {
        id: sectionId,
        title: sectionTitle,
        items: [],
      };
      setCVData((prev) => ({
        ...prev,
        customSections: [...prev.customSections, newSection],
      }));
    }
    if (!activeSections.includes(sectionId)) {
      setActiveSections([...activeSections, sectionId]);
    }
    setShowAddSectionModal(false);
  };

  const addCustomSectionItem = (sectionId: string) => {
    setCVData((prev) => ({
      ...prev,
      customSections: prev.customSections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: [
                ...section.items,
                { id: Date.now().toString(), title: "", description: "" },
              ],
            }
          : section
      ),
    }));
  };

  const updateCustomSectionItem = (
    sectionId: string,
    itemId: string,
    field: string,
    value: string
  ) => {
    setCVData((prev) => ({
      ...prev,
      customSections: prev.customSections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.map((item) =>
                item.id === itemId ? { ...item, [field]: value } : item
              ),
            }
          : section
      ),
    }));
  };

  const removeCustomSectionItem = (sectionId: string, itemId: string) => {
    setCVData((prev) => ({
      ...prev,
      customSections: prev.customSections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.filter((item) => item.id !== itemId),
            }
          : section
      ),
    }));
  };

  const removeCustomSection = (sectionId: string) => {
    setCVData((prev) => ({
      ...prev,
      customSections: prev.customSections.filter((section) => section.id !== sectionId),
    }));
    setActiveSections(activeSections.filter((id) => id !== sectionId));
  };

  // Get current template info
  const currentTemplate = TEMPLATES.find((t) => t.slug === templateSlug);

  // Afficher un écran de chargement pendant le chargement du CV
  if (isLoadingCV) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
          <p className="mt-4 text-gray-600">Chargement du CV...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-30 -mx-4 -mt-4 mb-6 border-b border-gray-200 bg-white px-4 py-3 lg:-mx-6 lg:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard/cvs">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            </Link>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                {importedCV?.title || cvData.personalInfo.fullName || "Nouveau CV"}
              </h1>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Template: {currentTemplate?.name || "Modern"}</span>
                {importedCV?.isAnalyzed && importedCV?.atsScore && (
                  <Badge variant="success" className="text-xs">
                    <Target className="h-3 w-3 mr-1" />
                    Score ATS: {importedCV.atsScore}%
                  </Badge>
                )}
                {!importedCV && (
                  <Badge variant="success" className="text-xs">
                    Sauvegardé
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowLanguageSelector(!showLanguageSelector)}
                disabled={isTranslating}
              >
                {isTranslating ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Globe className="mr-2 h-4 w-4" />
                )}
                {LANGUAGES.find((l) => l.code === currentLanguage)?.flag}
              </Button>
              {showLanguageSelector && !isTranslating && (
                <div className="absolute right-0 top-full mt-1 z-50 bg-white rounded-lg shadow-lg border border-gray-200 py-1 min-w-[150px]">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleTranslate(lang.code)}
                      className={`w-full px-3 py-2 text-sm text-left hover:bg-gray-100 flex items-center gap-2 ${
                        currentLanguage === lang.code ? "bg-primary/10 text-primary" : ""
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      {lang.name}
                      {currentLanguage === lang.code && <Check className="ml-auto h-4 w-4" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Button variant="outline" size="sm" onClick={handleAnalyze}>
              <Target className="mr-2 h-4 w-4" />
              Analyser
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowPreviewModal(true)}>
              <Eye className="mr-2 h-4 w-4" />
              Aperçu
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowExportModal(true)}>
              <Download className="mr-2 h-4 w-4" />
              Exporter
            </Button>
            <Button size="sm" onClick={handleSave} disabled={isSaving}>
              {isSaving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Sauvegarder
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Editor */}
        <div className="space-y-4">
          {/* Template & Colors Card */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  <Layout className="h-5 w-5" />
                  Template & Design
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTemplateSelector(!showTemplateSelector)}
                >
                  Changer de template
                </Button>
              </div>

              {showTemplateSelector && (
                <div className="mb-4 grid grid-cols-3 gap-2">
                  {TEMPLATES.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => {
                        setTemplateSlug(template.slug);
                        setShowTemplateSelector(false);
                      }}
                      className={`relative p-2 rounded-lg border-2 transition-all ${
                        templateSlug === template.slug
                          ? "border-primary bg-primary/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {template.isPremium && (
                        <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[7px] font-bold px-1 py-0.5 rounded-full">
                          PRO
                        </span>
                      )}
                      <div className="h-16 bg-gray-100 rounded mb-1 flex items-center justify-center text-xs text-gray-400">
                        {template.name}
                      </div>
                      <p className="text-[10px] font-medium text-gray-700 truncate">
                        {template.name}
                      </p>
                    </button>
                  ))}
                </div>
              )}

              <div>
                <Label className="text-sm mb-2 block">Couleur principale</Label>
                <div className="flex flex-wrap gap-2">
                  {COLOR_PALETTE.map((color) => (
                    <button
                      key={color.value}
                      onClick={() =>
                        setCustomization((prev) => ({ ...prev, primaryColor: color.value }))
                      }
                      className={`w-8 h-8 rounded-full transition-all ${
                        customization.primaryColor === color.value
                          ? "ring-2 ring-offset-2 ring-gray-400 scale-110"
                          : "hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={customization.showPhoto}
                    onChange={(e) =>
                      setCustomization((prev) => ({ ...prev, showPhoto: e.target.checked }))
                    }
                    className="rounded border-gray-300"
                  />
                  Afficher la photo
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={customization.showSkillBars}
                    onChange={(e) =>
                      setCustomization((prev) => ({ ...prev, showSkillBars: e.target.checked }))
                    }
                    className="rounded border-gray-300"
                  />
                  Barres de compétences
                </label>
              </div>
            </CardContent>
          </Card>

          {/* Personal Info Section */}
          <Card>
            <CardContent className="p-4">
              <SectionHeader
                title="Informations personnelles"
                icon={User}
                isOpen={openSections.personal}
                onToggle={() => toggleSection("personal")}
              />
              {openSections.personal && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {/* Photo Upload */}
                  <div className="sm:col-span-2 flex items-center gap-4 pb-4 border-b border-gray-200">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                        {photoPreview || cvData.personalInfo.photo ? (
                          <img
                            src={photoPreview || cvData.personalInfo.photo || undefined}
                            alt="Photo de profil"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Camera className="w-8 h-8 text-gray-400" />
                        )}
                      </div>
                      <button
                        onClick={() => photoInputRef.current?.click()}
                        className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors shadow-lg"
                      >
                        <Camera className="w-4 h-4" />
                      </button>
                      <input
                        ref={photoInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Photo de profil</p>
                      <p className="text-sm text-gray-500">
                        Cliquez pour ajouter ou modifier votre photo
                      </p>
                      <div className="mt-2 flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => photoInputRef.current?.click()}
                        >
                          <Camera className="mr-1 h-4 w-4" />
                          Choisir
                        </Button>
                        {(photoPreview || cvData.personalInfo.photo) && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-error"
                            onClick={() => {
                              setPhotoPreview(null);
                              updatePersonalInfo("photo", "");
                            }}
                          >
                            <Trash2 className="mr-1 h-4 w-4" />
                            Supprimer
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <Label htmlFor="fullName">Nom complet</Label>
                    <Input
                      id="fullName"
                      value={cvData.personalInfo.fullName}
                      onChange={(e) => updatePersonalInfo("fullName", e.target.value)}
                      placeholder="Jean Dupont"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="title">Titre professionnel</Label>
                    <Input
                      id="title"
                      value={cvData.personalInfo.title || ""}
                      onChange={(e) => updatePersonalInfo("title", e.target.value)}
                      placeholder="Développeur Full-Stack Senior"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        className="pl-9"
                        value={cvData.personalInfo.email}
                        onChange={(e) => updatePersonalInfo("email", e.target.value)}
                        placeholder="vous@exemple.com"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="phone">Téléphone</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        id="phone"
                        className="pl-9"
                        value={cvData.personalInfo.phone}
                        onChange={(e) => updatePersonalInfo("phone", e.target.value)}
                        placeholder="+225 07 07 07 07 07"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address">Localisation</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        id="address"
                        className="pl-9"
                        value={cvData.personalInfo.address}
                        onChange={(e) => updatePersonalInfo("address", e.target.value)}
                        placeholder="Abidjan, Côte d'Ivoire"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="linkedin">LinkedIn</Label>
                    <div className="relative">
                      <Linkedin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        id="linkedin"
                        className="pl-9"
                        value={cvData.personalInfo.linkedin}
                        onChange={(e) => updatePersonalInfo("linkedin", e.target.value)}
                        placeholder="linkedin.com/in/username"
                      />
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Summary Section */}
          <Card>
            <CardContent className="p-4">
              <SectionHeader
                title="Résumé professionnel"
                icon={User}
                isOpen={openSections.summary}
                onToggle={() => toggleSection("summary")}
              />
              {openSections.summary && (
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <Label htmlFor="summary">Présentez-vous en quelques lignes</Label>
                    <Button variant="ghost" size="sm" className="text-primary">
                      <Sparkles className="mr-1 h-4 w-4" />
                      Améliorer avec l&apos;IA
                    </Button>
                  </div>
                  <textarea
                    id="summary"
                    rows={4}
                    className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    value={cvData.summary}
                    onChange={(e) =>
                      setCVData((prev) => ({ ...prev, summary: e.target.value }))
                    }
                    placeholder="Décrivez votre parcours, vos compétences clés et vos objectifs professionnels..."
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    {cvData.summary.length}/500 caractères
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Experience Section */}
          <Card>
            <CardContent className="p-4">
              <SectionHeader
                title="Expériences professionnelles"
                icon={Briefcase}
                isOpen={openSections.experience}
                onToggle={() => toggleSection("experience")}
                onAdd={addExperience}
              />
              {openSections.experience && (
                <div className="mt-4 space-y-4">
                  {cvData.experiences.map((exp, index) => (
                    <div
                      key={exp.id}
                      className="rounded-lg border border-gray-200 p-4"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <GripVertical className="h-5 w-5 cursor-grab text-gray-400" />
                          <span className="text-sm font-medium text-gray-500">
                            Expérience {index + 1}
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-error hover:text-error"
                          onClick={() => removeExperience(exp.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <Label>Poste</Label>
                          <Input
                            value={exp.title}
                            onChange={(e) =>
                              updateExperience(exp.id, "title", e.target.value)
                            }
                            placeholder="Développeur Full-Stack"
                          />
                        </div>
                        <div>
                          <Label>Entreprise</Label>
                          <Input
                            value={exp.company}
                            onChange={(e) =>
                              updateExperience(exp.id, "company", e.target.value)
                            }
                            placeholder="Nom de l'entreprise"
                          />
                        </div>
                        <div>
                          <Label>Date de début</Label>
                          <Input
                            type="month"
                            value={exp.startDate}
                            onChange={(e) =>
                              updateExperience(exp.id, "startDate", e.target.value)
                            }
                          />
                        </div>
                        <div>
                          <Label>Date de fin</Label>
                          <Input
                            type="month"
                            value={exp.endDate}
                            onChange={(e) =>
                              updateExperience(exp.id, "endDate", e.target.value)
                            }
                            disabled={exp.current}
                          />
                          <label className="mt-1 flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={exp.current}
                              onChange={(e) =>
                                updateExperience(exp.id, "current", e.target.checked)
                              }
                              className="rounded border-gray-300"
                            />
                            Poste actuel
                          </label>
                        </div>
                        <div className="sm:col-span-2">
                          <div className="flex items-center justify-between mb-1">
                            <Label>Description</Label>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-primary text-xs"
                            >
                              <Sparkles className="mr-1 h-3 w-3" />
                              Améliorer
                            </Button>
                          </div>
                          <textarea
                            rows={3}
                            className="w-full rounded-lg border border-gray-300 p-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                            value={exp.description}
                            onChange={(e) =>
                              updateExperience(exp.id, "description", e.target.value)
                            }
                            placeholder="• Décrivez vos responsabilités et réalisations..."
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Education Section */}
          <Card>
            <CardContent className="p-4">
              <SectionHeader
                title="Formation"
                icon={GraduationCap}
                isOpen={openSections.education}
                onToggle={() => toggleSection("education")}
                onAdd={addEducation}
              />
              {openSections.education && (
                <div className="mt-4 space-y-4">
                  {cvData.education.map((edu, index) => (
                    <div
                      key={edu.id}
                      className="rounded-lg border border-gray-200 p-4"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-sm font-medium text-gray-500">
                          Formation {index + 1}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-error hover:text-error"
                          onClick={() => removeEducation(edu.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <Label>Diplôme</Label>
                          <Input
                            value={edu.degree}
                            onChange={(e) =>
                              updateEducation(edu.id, "degree", e.target.value)
                            }
                            placeholder="Master en Informatique"
                          />
                        </div>
                        <div>
                          <Label>Établissement</Label>
                          <Input
                            value={edu.school}
                            onChange={(e) =>
                              updateEducation(edu.id, "school", e.target.value)
                            }
                            placeholder="Nom de l'école"
                          />
                        </div>
                        <div>
                          <Label>Lieu</Label>
                          <Input
                            value={edu.location}
                            onChange={(e) =>
                              updateEducation(edu.id, "location", e.target.value)
                            }
                            placeholder="Ville"
                          />
                        </div>
                        <div>
                          <Label>Date de début</Label>
                          <Input
                            type="month"
                            value={edu.startDate}
                            onChange={(e) =>
                              updateEducation(edu.id, "startDate", e.target.value)
                            }
                          />
                        </div>
                        <div>
                          <Label>Date de fin</Label>
                          <Input
                            type="month"
                            value={edu.endDate}
                            onChange={(e) =>
                              updateEducation(edu.id, "endDate", e.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Skills Section */}
          <Card>
            <CardContent className="p-4">
              <SectionHeader
                title="Compétences"
                icon={Wrench}
                isOpen={openSections.skills}
                onToggle={() => toggleSection("skills")}
                onAdd={addSkill}
              />
              {openSections.skills && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {cvData.skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-center gap-2 rounded-lg border border-gray-200 p-2"
                    >
                      <Input
                        value={skill.name}
                        onChange={(e) =>
                          updateSkill(skill.id, "name", e.target.value)
                        }
                        placeholder="Compétence"
                        className="flex-1"
                      />
                      <select
                        value={skill.level}
                        onChange={(e) =>
                          updateSkill(skill.id, "level", parseInt(e.target.value))
                        }
                        className="rounded border border-gray-300 p-1.5 text-sm"
                      >
                        <option value={1}>Débutant</option>
                        <option value={2}>Basique</option>
                        <option value={3}>Intermédiaire</option>
                        <option value={4}>Avancé</option>
                        <option value={5}>Expert</option>
                      </select>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-error"
                        onClick={() => removeSkill(skill.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Languages Section */}
          <Card>
            <CardContent className="p-4">
              <SectionHeader
                title="Langues"
                icon={Languages}
                isOpen={openSections.languages}
                onToggle={() => toggleSection("languages")}
                onAdd={addLanguage}
              />
              {openSections.languages && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {cvData.languages.map((lang) => (
                    <div
                      key={lang.id}
                      className="flex items-center gap-2 rounded-lg border border-gray-200 p-2"
                    >
                      <Input
                        value={lang.name}
                        onChange={(e) =>
                          updateLanguage(lang.id, "name", e.target.value)
                        }
                        placeholder="Langue"
                        className="flex-1"
                      />
                      <select
                        value={lang.level}
                        onChange={(e) =>
                          updateLanguage(lang.id, "level", e.target.value)
                        }
                        className="rounded border border-gray-300 p-1.5 text-sm"
                      >
                        <option value="Débutant">Débutant</option>
                        <option value="Intermédiaire">Intermédiaire</option>
                        <option value="Avancé">Avancé</option>
                        <option value="Professionnel">Professionnel</option>
                        <option value="Natif">Natif</option>
                      </select>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-error"
                        onClick={() => removeLanguage(lang.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Certifications Section */}
          {(activeSections.includes("certifications") || cvData.certifications.length > 0) && (
            <Card>
              <CardContent className="p-4">
                <SectionHeader
                  title="Certifications"
                  icon={Award}
                  isOpen={openSections.certifications}
                  onToggle={() => toggleSection("certifications")}
                  onAdd={addCertification}
                />
                {openSections.certifications && (
                  <div className="mt-4 space-y-3">
                    {cvData.certifications.map((cert) => (
                      <div
                        key={cert.id}
                        className="rounded-lg border border-gray-200 p-3"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-sm font-medium text-gray-500">
                            Certification
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-error"
                            onClick={() => removeCertification(cert.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="sm:col-span-2">
                            <Label>Nom de la certification</Label>
                            <Input
                              value={cert.name}
                              onChange={(e) =>
                                updateCertification(cert.id, "name", e.target.value)
                              }
                              placeholder="AWS Solutions Architect"
                            />
                          </div>
                          <div>
                            <Label>Organisme</Label>
                            <Input
                              value={cert.issuer}
                              onChange={(e) =>
                                updateCertification(cert.id, "issuer", e.target.value)
                              }
                              placeholder="Amazon Web Services"
                            />
                          </div>
                          <div>
                            <Label>Date d&apos;obtention</Label>
                            <Input
                              type="month"
                              value={cert.date}
                              onChange={(e) =>
                                updateCertification(cert.id, "date", e.target.value)
                              }
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <Label>URL (optionnel)</Label>
                            <Input
                              value={cert.url || ""}
                              onChange={(e) =>
                                updateCertification(cert.id, "url", e.target.value)
                              }
                              placeholder="https://..."
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    {cvData.certifications.length === 0 && (
                      <p className="text-sm text-gray-500 text-center py-4">
                        Aucune certification ajoutée. Cliquez sur &quot;Ajouter&quot; pour commencer.
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Projects Section */}
          {(activeSections.includes("projects") || cvData.projects.length > 0) && (
            <Card>
              <CardContent className="p-4">
                <SectionHeader
                  title="Projets"
                  icon={FolderOpen}
                  isOpen={openSections.projects}
                  onToggle={() => toggleSection("projects")}
                  onAdd={addProject}
                />
                {openSections.projects && (
                  <div className="mt-4 space-y-3">
                    {cvData.projects.map((project) => (
                      <div
                        key={project.id}
                        className="rounded-lg border border-gray-200 p-3"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-sm font-medium text-gray-500">
                            Projet
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-error"
                            onClick={() => removeProject(project.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid gap-3">
                          <div>
                            <Label>Nom du projet</Label>
                            <Input
                              value={project.name}
                              onChange={(e) =>
                                updateProject(project.id, "name", e.target.value)
                              }
                              placeholder="Application de gestion..."
                            />
                          </div>
                          <div>
                            <Label>Description</Label>
                            <textarea
                              rows={2}
                              className="w-full rounded-lg border border-gray-300 p-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                              value={project.description}
                              onChange={(e) =>
                                updateProject(project.id, "description", e.target.value)
                              }
                              placeholder="Décrivez le projet et votre contribution..."
                            />
                          </div>
                          <div>
                            <Label>Technologies (séparées par des virgules)</Label>
                            <Input
                              value={project.technologies.join(", ")}
                              onChange={(e) =>
                                updateProject(
                                  project.id,
                                  "technologies",
                                  e.target.value.split(",").map((t) => t.trim())
                                )
                              }
                              placeholder="React, Node.js, PostgreSQL"
                            />
                          </div>
                          <div>
                            <Label>URL (optionnel)</Label>
                            <Input
                              value={project.url || ""}
                              onChange={(e) =>
                                updateProject(project.id, "url", e.target.value)
                              }
                              placeholder="https://github.com/..."
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    {cvData.projects.length === 0 && (
                      <p className="text-sm text-gray-500 text-center py-4">
                        Aucun projet ajouté. Cliquez sur &quot;Ajouter&quot; pour commencer.
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Custom Sections (Interests, etc.) */}
          {cvData.customSections.map((section) => (
            <Card key={section.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="flex items-center gap-2 font-semibold text-gray-900 hover:text-primary"
                  >
                    <Heart className="h-5 w-5" />
                    {section.title}
                    {openSections[section.id] ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => addCustomSectionItem(section.id)}
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Ajouter
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-error"
                      onClick={() => removeCustomSection(section.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {openSections[section.id] && (
                  <div className="mt-4 space-y-3">
                    {section.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start gap-2 rounded-lg border border-gray-200 p-3"
                      >
                        <div className="flex-1 grid gap-2">
                          <Input
                            value={item.title}
                            onChange={(e) =>
                              updateCustomSectionItem(
                                section.id,
                                item.id,
                                "title",
                                e.target.value
                              )
                            }
                            placeholder="Titre"
                          />
                          <Input
                            value={item.description || ""}
                            onChange={(e) =>
                              updateCustomSectionItem(
                                section.id,
                                item.id,
                                "description",
                                e.target.value
                              )
                            }
                            placeholder="Description (optionnel)"
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-error"
                          onClick={() =>
                            removeCustomSectionItem(section.id, item.id)
                          }
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    {section.items.length === 0 && (
                      <p className="text-sm text-gray-500 text-center py-4">
                        Aucun élément ajouté. Cliquez sur &quot;Ajouter&quot; pour commencer.
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}

          {/* Add Section Button */}
          <Card className="border-dashed border-2 border-gray-300 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => setShowAddSectionModal(true)}>
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <PlusCircle className="h-5 w-5" />
                <span className="font-medium">Ajouter une section</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Preview - Format A4 amélioré */}
        <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)]">
          <Card className="h-full overflow-hidden">
            <div className="flex items-center justify-between border-b border-gray-200 p-3">
              <h3 className="font-semibold text-gray-900">Aperçu du CV (A4)</h3>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setPreviewScale(Math.max(0.3, previewScale - 0.1))}
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <span className="text-sm text-gray-500 w-12 text-center">
                  {Math.round(previewScale * 100)}%
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setPreviewScale(Math.min(1.5, previewScale + 0.1))}
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPreviewModal(true)}
                  title="Plein écran"
                >
                  <Maximize2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div
              className="overflow-auto bg-gray-100 p-4"
              style={{ height: "calc(100% - 52px)" }}
            >
              <div className="flex justify-center" ref={previewRef}>
                {/* Container format A4: 210mm x 297mm avec scale pour l'aperçu */}
                <div
                  className="bg-white shadow-xl"
                  style={{
                    transform: `scale(${previewScale})`,
                    transformOrigin: 'top center',
                  }}
                >
                  <CVPreview
                    data={cvData}
                    customization={customization}
                    templateSlug={templateSlug}
                    scale={1}
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Preview Modal - Plein écran */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl max-h-[95vh] overflow-auto bg-gray-100 rounded-lg">
            <div className="sticky top-0 z-10 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Aperçu du CV - Format A4</h2>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowExportModal(true)}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Exporter
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPreviewModal(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
            <div className="p-8 flex justify-center">
              <div
                className="bg-white shadow-2xl"
                style={{
                  width: '210mm',
                  minHeight: '297mm',
                }}
              >
                <CVPreview
                  data={cvData}
                  customization={customization}
                  templateSlug={templateSlug}
                  scale={1}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analyzer Modal */}
      {showAnalyzerModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Analyse du CV</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAnalyzerModal(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {isAnalyzing ? (
                <div className="text-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                  <p className="text-gray-600">Analyse en cours avec l&apos;IA...</p>
                </div>
              ) : analysisResult ? (
                <div className="space-y-6">
                  {/* Scores */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-500 mb-1">Score global</p>
                      <p className={`text-3xl font-bold ${
                        analysisResult.score >= 80 ? "text-green-600" :
                        analysisResult.score >= 60 ? "text-amber-600" : "text-red-600"
                      }`}>
                        {analysisResult.score}%
                      </p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-500 mb-1">Score ATS</p>
                      <p className={`text-3xl font-bold ${
                        analysisResult.atsScore >= 80 ? "text-green-600" :
                        analysisResult.atsScore >= 60 ? "text-amber-600" : "text-red-600"
                      }`}>
                        {analysisResult.atsScore}%
                      </p>
                    </div>
                  </div>

                  {/* Suggestions */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">
                      Suggestions d&apos;amélioration
                    </h3>
                    <ul className="space-y-2">
                      {analysisResult.suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <Sparkles className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setShowAnalyzerModal(false)}
                    >
                      Fermer
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={handleImproveWithAI}
                      disabled={isImproving}
                    >
                      {isImproving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Amélioration...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-4 w-4" />
                          Améliorer avec l&apos;IA
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Exporter le CV</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowExportModal(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => handleExport("pdf")}
                  disabled={isExporting}
                  className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <FileDown className="h-6 w-6 text-red-600" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-gray-900">Exporter en PDF</p>
                    <p className="text-sm text-gray-500">Format standard, idéal pour envoyer</p>
                  </div>
                </button>

                <button
                  onClick={() => handleExport("print")}
                  disabled={isExporting}
                  className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Printer className="h-6 w-6 text-gray-600" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-gray-900">Imprimer</p>
                    <p className="text-sm text-gray-500">Imprimer directement</p>
                  </div>
                </button>
              </div>

              {isExporting && (
                <div className="mt-4 text-center">
                  <Loader2 className="h-6 w-6 animate-spin text-primary mx-auto" />
                  <p className="text-sm text-gray-500 mt-2">Export en cours...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Add Section Modal */}
      {showAddSectionModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Ajouter une section</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAddSectionModal(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="space-y-3">
                {/* Certifications */}
                {!activeSections.includes("certifications") && cvData.certifications.length === 0 && (
                  <button
                    onClick={() => {
                      setActiveSections([...activeSections, "certifications"]);
                      setOpenSections((prev) => ({ ...prev, certifications: true }));
                      setShowAddSectionModal(false);
                    }}
                    className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-4"
                  >
                    <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                      <Award className="h-6 w-6 text-amber-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Certifications</p>
                      <p className="text-sm text-gray-500">Diplômes et certifications professionnelles</p>
                    </div>
                  </button>
                )}

                {/* Projects */}
                {!activeSections.includes("projects") && cvData.projects.length === 0 && (
                  <button
                    onClick={() => {
                      setActiveSections([...activeSections, "projects"]);
                      setOpenSections((prev) => ({ ...prev, projects: true }));
                      setShowAddSectionModal(false);
                    }}
                    className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-4"
                  >
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FolderOpen className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Projets</p>
                      <p className="text-sm text-gray-500">Projets personnels ou professionnels</p>
                    </div>
                  </button>
                )}

                {/* Centres d'intérêt */}
                {!cvData.customSections.find((s) => s.id === "interests") && (
                  <button
                    onClick={() => addCustomSection("interests", "Centres d'intérêt")}
                    className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-4"
                  >
                    <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                      <Heart className="h-6 w-6 text-pink-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Centres d&apos;intérêt</p>
                      <p className="text-sm text-gray-500">Hobbies et activités extra-professionnelles</p>
                    </div>
                  </button>
                )}

                {/* Bénévolat */}
                {!cvData.customSections.find((s) => s.id === "volunteering") && (
                  <button
                    onClick={() => addCustomSection("volunteering", "Bénévolat")}
                    className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-4"
                  >
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Heart className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Bénévolat</p>
                      <p className="text-sm text-gray-500">Expériences de bénévolat et engagement associatif</p>
                    </div>
                  </button>
                )}

                {/* Publications */}
                {!cvData.customSections.find((s) => s.id === "publications") && (
                  <button
                    onClick={() => addCustomSection("publications", "Publications")}
                    className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-4"
                  >
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <FileText className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Publications</p>
                      <p className="text-sm text-gray-500">Articles, livres et publications académiques</p>
                    </div>
                  </button>
                )}

                {/* Références */}
                {!cvData.customSections.find((s) => s.id === "references") && (
                  <button
                    onClick={() => addCustomSection("references", "Références")}
                    className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-4"
                  >
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <User className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Références</p>
                      <p className="text-sm text-gray-500">Contacts professionnels de référence</p>
                    </div>
                  </button>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setShowAddSectionModal(false)}
                >
                  Annuler
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

    </div>
  );
}
