"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Button, Card, CardContent, Badge } from "@/components/ui";
import { useCVStore, ImportedCV, CVData } from "@/store/cvStore";
import {
  FileText,
  Upload,
  Target,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Loader2,
  Sparkles,
  TrendingUp,
  List,
  BarChart3,
  Check,
  FileDown,
} from "lucide-react";

interface AnalysisResult {
  score: number;
  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  keywords: {
    found: string[];
    missing: string[];
  };
}

interface UserCV {
  id: string;
  title: string;
  updatedAt: string;
  isImported?: boolean;
  fileName?: string;
  isAnalyzed?: boolean;
  atsScore?: number;
}

export default function AnalyzerPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedCV, setSelectedCV] = useState<string | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isApplyingSuggestions, setIsApplyingSuggestions] = useState(false);
  const [suggestionsApplied, setSuggestionsApplied] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [analyzedCVData, setAnalyzedCVData] = useState<CVData | null>(null);

  // Store pour les CVs importés
  const { importedCVs, addImportedCV, updateImportedCV } = useCVStore();

  // CVs de base + CVs importés
  const baseCVs: UserCV[] = [
    { id: "1", title: "CV Développeur Full Stack", updatedAt: "2024-01-15" },
    { id: "2", title: "CV Chef de Projet", updatedAt: "2024-01-10" },
  ];

  // Combiner les CVs de base avec les CVs importés
  const userCVs: UserCV[] = [
    ...baseCVs,
    ...importedCVs.map((cv) => ({
      id: cv.id,
      title: cv.title,
      updatedAt: cv.updatedAt,
      isImported: true,
      fileName: cv.fileName,
      isAnalyzed: cv.isAnalyzed,
      atsScore: cv.atsScore,
    })),
  ];

  // Importer un CV
  const handleImportCV = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/msword",
      ];

      if (!allowedTypes.includes(file.type)) {
        alert("Format non supporté. Veuillez importer un fichier PDF ou Word.");
        return;
      }

      const newCV: ImportedCV = {
        id: `imported-${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ""),
        updatedAt: new Date().toISOString().split("T")[0],
        isImported: true,
        fileName: file.name,
        fileType: file.type,
      };

      addImportedCV(newCV);
      setSelectedCV(newCV.id);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // Simuler l'extraction des données du CV
  const extractCVData = (cvTitle: string): CVData => {
    // Simulation de l'extraction des données depuis le fichier CV
    // En production, cela utiliserait une API d'extraction de texte (OCR, etc.)
    return {
      personalInfo: {
        fullName: cvTitle.replace("CV - ", "").replace("CV ", "") || "Candidat",
        title: "Développeur Full-Stack",
        email: "contact@email.com",
        phone: "+225 07 00 00 00 00",
        address: "Abidjan, Côte d'Ivoire",
        linkedin: "linkedin.com/in/candidat",
      },
      summary: "Développeur passionné avec une solide expérience en développement web. Maîtrise des technologies modernes et capacité à travailler en équipe sur des projets complexes.",
      experiences: [
        {
          id: "exp1",
          title: "Développeur Full-Stack",
          company: "Tech Company",
          location: "Abidjan",
          startDate: "2022-01",
          endDate: "",
          current: true,
          description: "• Développement d'applications web avec React et Node.js\n• Mise en place d'API RESTful\n• Collaboration avec l'équipe design",
        },
        {
          id: "exp2",
          title: "Développeur Frontend",
          company: "Startup Digital",
          location: "Abidjan",
          startDate: "2020-06",
          endDate: "2021-12",
          current: false,
          description: "• Création d'interfaces utilisateur responsives\n• Intégration de maquettes\n• Optimisation des performances",
        },
      ],
      education: [
        {
          id: "edu1",
          degree: "Master en Informatique",
          school: "Université de Cocody",
          location: "Abidjan",
          startDate: "2018-09",
          endDate: "2020-06",
          description: "Spécialisation en génie logiciel",
        },
      ],
      skills: [
        { id: "sk1", name: "JavaScript", level: 5 },
        { id: "sk2", name: "React", level: 5 },
        { id: "sk3", name: "Node.js", level: 4 },
        { id: "sk4", name: "PostgreSQL", level: 4 },
        { id: "sk5", name: "Git", level: 4 },
      ],
      languages: [
        { id: "lang1", name: "Français", level: "Natif" },
        { id: "lang2", name: "Anglais", level: "Professionnel" },
      ],
      certifications: [],
      projects: [],
      customSections: [],
    };
  };

  const handleAnalyze = async () => {
    if (!selectedCV || !jobDescription) return;

    setIsAnalyzing(true);
    setSuggestionsApplied(false);

    // Simulation d'analyse
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Extraire les données du CV sélectionné
    const selectedCVInfo = userCVs.find((cv) => cv.id === selectedCV);
    const extractedData = extractCVData(selectedCVInfo?.title || "CV");
    setAnalyzedCVData(extractedData);

    const analysisResult: AnalysisResult = {
      score: 78,
      atsScore: 85,
      strengths: [
        "Expérience pertinente en développement web",
        "Compétences techniques bien présentées",
        "Format de CV compatible ATS",
        "Résumé professionnel clair et concis",
      ],
      weaknesses: [
        "Manque de mots-clés spécifiques au poste",
        "Les réalisations ne sont pas quantifiées",
        "Section compétences à réorganiser par pertinence",
      ],
      suggestions: [
        "Ajoutez des chiffres à vos réalisations (ex: +25% de productivité)",
        "Incluez les mots-clés: 'gestion de projet', 'agile', 'scrum'",
        "Mettez en avant vos certifications techniques",
        "Personnalisez votre résumé pour ce poste spécifique",
      ],
      keywords: {
        found: ["JavaScript", "React", "Node.js", "PostgreSQL", "Git"],
        missing: ["TypeScript", "Docker", "AWS", "CI/CD", "Agile"],
      },
    };

    setResult(analysisResult);

    // Mettre à jour le CV dans le store avec le score ATS
    if (selectedCVInfo?.isImported) {
      updateImportedCV(selectedCV, {
        atsScore: analysisResult.atsScore,
        isAnalyzed: true,
        cvData: extractedData,
      });
    }

    setIsAnalyzing(false);
  };

  // Appliquer les suggestions automatiquement
  const handleApplySuggestions = async () => {
    if (!result || !selectedCV || !analyzedCVData) return;

    setIsApplyingSuggestions(true);

    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Améliorer les données du CV
    const improvedCVData: CVData = {
      ...analyzedCVData,
      summary: analyzedCVData.summary + " Expert en méthodologies Agile et Scrum, avec une forte capacité à livrer des projets dans les délais. Certifié AWS Cloud Practitioner.",
      experiences: analyzedCVData.experiences.map((exp, index) => ({
        ...exp,
        description: index === 0
          ? exp.description + "\n• Amélioration de la productivité de l'équipe de 25%\n• Réduction du temps de chargement des applications de 40%\n• Gestion de projet avec méthodologie Agile/Scrum"
          : exp.description + "\n• Augmentation du taux de conversion de 15%\n• Livraison de 10+ projets dans les délais",
      })),
      skills: [
        ...analyzedCVData.skills,
        { id: "sk6", name: "TypeScript", level: 4 },
        { id: "sk7", name: "Docker", level: 3 },
        { id: "sk8", name: "AWS", level: 3 },
        { id: "sk9", name: "CI/CD", level: 3 },
        { id: "sk10", name: "Agile/Scrum", level: 4 },
      ],
      certifications: [
        { id: "cert1", name: "AWS Cloud Practitioner", issuer: "Amazon Web Services", date: "2023-06" },
        { id: "cert2", name: "Professional Scrum Master I", issuer: "Scrum.org", date: "2023-03" },
      ],
    };

    setAnalyzedCVData(improvedCVData);

    // Mettre à jour les scores
    const newAtsScore = Math.min(98, result.atsScore + 10);
    setResult((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        score: Math.min(95, prev.score + 15),
        atsScore: newAtsScore,
        weaknesses: ["Certains détails pourraient encore être affinés"],
        keywords: {
          ...prev.keywords,
          found: [...prev.keywords.found, "TypeScript", "Docker", "AWS"],
          missing: ["CI/CD", "Agile"].filter(k => !prev.keywords.found.includes(k)),
        },
      };
    });

    // Mettre à jour le CV dans le store
    const selectedCVInfo = userCVs.find((cv) => cv.id === selectedCV);
    if (selectedCVInfo?.isImported) {
      updateImportedCV(selectedCV, {
        atsScore: newAtsScore,
        cvData: improvedCVData,
      });
    }

    setIsApplyingSuggestions(false);
    setSuggestionsApplied(true);
  };

  // Exporter le CV amélioré en PDF
  const handleExportImprovedCV = async () => {
    if (!analyzedCVData || !result) return;

    setIsExporting(true);

    try {
      const selectedCVInfo = userCVs.find((cv) => cv.id === selectedCV);
      const cvTitle = selectedCVInfo?.title || "CV";
      const primaryColor = "#0A66C2";

      // Créer le HTML du CV amélioré
      const tempContainer = document.createElement("div");
      tempContainer.id = "cv-export-container";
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

      const cvHTML = `
        <div style="
          width: 794px;
          min-height: 1123px;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 12px;
          background: white;
          line-height: 1.6;
        ">
          <div style="display: flex; min-height: 1123px;">
            <!-- Sidebar -->
            <div style="
              width: 35%;
              min-height: 1123px;
              background-color: ${primaryColor};
              color: white;
              padding: 28px 24px;
              box-sizing: border-box;
            ">
              <!-- Photo placeholder -->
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
                  font-size: 32px;
                  font-weight: 700;
                ">
                  ${analyzedCVData.personalInfo.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}
                </div>
              </div>

              <!-- Contact -->
              <div style="margin-bottom: 28px;">
                <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; margin-bottom: 16px; opacity: 0.95; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 8px;">Contact</h3>
                <div style="font-size: 12px; line-height: 1.6;">
                  ${analyzedCVData.personalInfo.email ? `<div style="margin-bottom: 12px;">${analyzedCVData.personalInfo.email}</div>` : ''}
                  ${analyzedCVData.personalInfo.phone ? `<div style="margin-bottom: 12px;">${analyzedCVData.personalInfo.phone}</div>` : ''}
                  ${analyzedCVData.personalInfo.address ? `<div style="margin-bottom: 12px;">${analyzedCVData.personalInfo.address}</div>` : ''}
                  ${analyzedCVData.personalInfo.linkedin ? `<div style="margin-bottom: 12px;">${analyzedCVData.personalInfo.linkedin}</div>` : ''}
                </div>
              </div>

              <!-- Skills -->
              ${analyzedCVData.skills.length > 0 ? `
                <div style="margin-bottom: 28px;">
                  <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; margin-bottom: 16px; opacity: 0.95; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 8px;">Compétences</h3>
                  <div>
                    ${analyzedCVData.skills.map(skill => `
                      <div style="margin-bottom: 14px;">
                        <div style="font-size: 12px; margin-bottom: 6px; font-weight: 500;">${skill.name}</div>
                        <div style="height: 6px; background: rgba(255,255,255,0.3); border-radius: 3px; overflow: hidden;">
                          <div style="height: 100%; background: white; border-radius: 3px; width: ${skill.level * 20}%;"></div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <!-- Languages -->
              ${analyzedCVData.languages.length > 0 ? `
                <div style="margin-bottom: 28px;">
                  <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; margin-bottom: 16px; opacity: 0.95; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 8px;">Langues</h3>
                  <div style="font-size: 12px;">
                    ${analyzedCVData.languages.map(lang => `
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
              <div style="margin-bottom: 24px; padding-bottom: 16px; border-bottom: 3px solid ${primaryColor};">
                <h1 style="font-size: 28px; font-weight: 700; color: ${primaryColor}; margin: 0; letter-spacing: -0.5px; line-height: 1.2;">
                  ${analyzedCVData.personalInfo.fullName}
                </h1>
                ${analyzedCVData.personalInfo.title ? `<p style="font-size: 15px; color: #4B5563; margin-top: 8px; font-weight: 500; letter-spacing: 0.3px;">${analyzedCVData.personalInfo.title}</p>` : ''}
              </div>

              <!-- Summary -->
              ${analyzedCVData.summary ? `
                <div style="margin-bottom: 24px;">
                  <h2 style="font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: ${primaryColor}; margin-bottom: 12px; padding-bottom: 6px; border-bottom: 1px solid ${primaryColor}30;">Profil</h2>
                  <p style="font-size: 12px; color: #374151; line-height: 1.7; text-align: justify;">${analyzedCVData.summary}</p>
                </div>
              ` : ''}

              <!-- Experiences -->
              ${analyzedCVData.experiences.length > 0 ? `
                <div style="margin-bottom: 24px;">
                  <h2 style="font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: ${primaryColor}; margin-bottom: 16px; padding-bottom: 6px; border-bottom: 1px solid ${primaryColor}30;">Expériences Professionnelles</h2>
                  ${analyzedCVData.experiences.map(exp => `
                    <div style="margin-bottom: 18px;">
                      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <div>
                          <h3 style="font-size: 14px; font-weight: 600; color: #111827; margin: 0 0 4px 0; letter-spacing: 0.2px;">${exp.title}</h3>
                          <p style="font-size: 12px; color: #6B7280; margin: 0; font-weight: 500;">${exp.company}${exp.location ? ` • ${exp.location}` : ''}</p>
                        </div>
                        <span style="font-size: 11px; color: #9CA3AF; font-weight: 500; white-space: nowrap;">${exp.startDate ? exp.startDate.substring(0, 7) : ''} - ${exp.current ? 'Présent' : (exp.endDate ? exp.endDate.substring(0, 7) : '')}</span>
                      </div>
                      ${exp.description ? `<p style="font-size: 11.5px; color: #4B5563; margin-top: 10px; white-space: pre-line; line-height: 1.65; padding-left: 12px; border-left: 2px solid ${primaryColor}40;">${exp.description}</p>` : ''}
                    </div>
                  `).join('')}
                </div>
              ` : ''}

              <!-- Education -->
              ${analyzedCVData.education.length > 0 ? `
                <div style="margin-bottom: 24px;">
                  <h2 style="font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: ${primaryColor}; margin-bottom: 16px; padding-bottom: 6px; border-bottom: 1px solid ${primaryColor}30;">Formation</h2>
                  ${analyzedCVData.education.map(edu => `
                    <div style="margin-bottom: 14px;">
                      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <div>
                          <h3 style="font-size: 14px; font-weight: 600; color: #111827; margin: 0 0 4px 0; letter-spacing: 0.2px;">${edu.degree}</h3>
                          <p style="font-size: 12px; color: #6B7280; margin: 0; font-weight: 500;">${edu.school}${edu.location ? ` • ${edu.location}` : ''}</p>
                        </div>
                        <span style="font-size: 11px; color: #9CA3AF; font-weight: 500;">${edu.startDate ? edu.startDate.substring(0, 7) : ''} - ${edu.endDate ? edu.endDate.substring(0, 7) : ''}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}

              <!-- Certifications -->
              ${analyzedCVData.certifications && analyzedCVData.certifications.length > 0 ? `
                <div style="margin-bottom: 24px;">
                  <h2 style="font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: ${primaryColor}; margin-bottom: 14px; padding-bottom: 6px; border-bottom: 1px solid ${primaryColor}30;">Certifications</h2>
                  ${analyzedCVData.certifications.map(cert => `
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
            </div>
          </div>
        </div>
      `;

      tempContainer.innerHTML = cvHTML;

      await new Promise(resolve => setTimeout(resolve, 100));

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

      document.body.removeChild(tempContainer);

      const imgData = canvas.toDataURL("image/png", 1.0);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${cvTitle.replace(/\s+/g, "_")}_Optimise.pdf`);
    } catch (error) {
      console.error("Erreur lors de l'export:", error);
      alert("Une erreur est survenue lors de l'export. Veuillez réessayer.");
    }

    setIsExporting(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-amber-600";
    return "text-red-600";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-green-100";
    if (score >= 60) return "bg-amber-100";
    return "bg-red-100";
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analyseur de CV</h1>
        <p className="text-gray-600">
          Analysez votre CV par rapport à une offre d&apos;emploi et obtenez des
          recommandations personnalisées.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Formulaire d'analyse */}
        <div className="space-y-6">
          {/* Sélection du CV */}
          <Card>
            <CardContent className="p-6">
              <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                1. Sélectionnez votre CV
              </h2>
              <div className="space-y-3">
                {userCVs.map((cv) => (
                  <label
                    key={cv.id}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedCV === cv.id
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="cv"
                      value={cv.id}
                      checked={selectedCV === cv.id}
                      onChange={() => setSelectedCV(cv.id)}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedCV === cv.id
                          ? "border-primary bg-primary"
                          : "border-gray-300"
                      }`}
                    >
                      {selectedCV === cv.id && (
                        <CheckCircle className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{cv.title}</p>
                      <p className="text-sm text-gray-500">
                        Modifié le {cv.updatedAt}
                        {cv.isAnalyzed && cv.atsScore && (
                          <span className="ml-2 text-green-600 font-medium">
                            • Score ATS: {cv.atsScore}%
                          </span>
                        )}
                      </p>
                    </div>
                  </label>
                ))}

                <button
                  onClick={handleImportCV}
                  className="w-full p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-primary hover:bg-primary/5 text-gray-500 hover:text-primary transition-colors flex items-center justify-center gap-2"
                >
                  <Upload className="w-5 h-5" />
                  Importer un nouveau CV
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            </CardContent>
          </Card>

          {/* Description du poste */}
          <Card>
            <CardContent className="p-6">
              <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                2. Collez la description du poste
              </h2>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Collez ici la description complète de l'offre d'emploi pour une analyse précise..."
                className="w-full h-48 p-4 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
              />
              <p className="text-sm text-gray-500 mt-2">
                {jobDescription.length} caractères
              </p>
            </CardContent>
          </Card>

          {/* Bouton d'analyse */}
          <Button
            onClick={handleAnalyze}
            disabled={!selectedCV || !jobDescription || isAnalyzing}
            className="w-full"
            size="lg"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Analyse en cours...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Analyser mon CV (8 crédits)
              </>
            )}
          </Button>
        </div>

        {/* Résultats */}
        <div className="space-y-6">
          {!result && !isAnalyzing && (
            <Card className="h-full flex items-center justify-center">
              <CardContent className="p-12 text-center">
                <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Résultats de l&apos;analyse
                </h3>
                <p className="text-gray-500">
                  Sélectionnez un CV et collez une offre d&apos;emploi pour
                  commencer l&apos;analyse.
                </p>
              </CardContent>
            </Card>
          )}

          {isAnalyzing && (
            <Card className="h-full flex items-center justify-center">
              <CardContent className="p-12 text-center">
                <Loader2 className="w-16 h-16 text-primary mx-auto mb-4 animate-spin" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Analyse en cours...
                </h3>
                <p className="text-gray-500">
                  Notre IA analyse votre CV par rapport à l&apos;offre d&apos;emploi.
                </p>
              </CardContent>
            </Card>
          )}

          {result && !isAnalyzing && (
            <>
              {/* Bouton Export CV Amélioré */}
              <div className="flex justify-end mb-4">
                <Button
                  onClick={handleExportImprovedCV}
                  disabled={isExporting || !suggestionsApplied}
                  variant={suggestionsApplied ? "default" : "outline"}
                  className="gap-2"
                >
                  {isExporting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Export en cours...
                    </>
                  ) : (
                    <>
                      <FileDown className="w-4 h-4" />
                      {suggestionsApplied ? "Télécharger CV Optimisé" : "Appliquez d'abord les suggestions"}
                    </>
                  )}
                </Button>
              </div>

              {/* Scores */}
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-sm text-gray-500 mb-2">
                      Score de correspondance
                    </p>
                    <div
                      className={`text-4xl font-bold ${getScoreColor(
                        result.score
                      )}`}
                    >
                      {result.score}%
                    </div>
                    <div
                      className={`inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-full text-sm ${getScoreBg(
                        result.score
                      )} ${getScoreColor(result.score)}`}
                    >
                      <TrendingUp className="w-4 h-4" />
                      {result.score >= 80
                        ? "Excellent"
                        : result.score >= 60
                        ? "Bon"
                        : "À améliorer"}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-sm text-gray-500 mb-2">Score ATS</p>
                    <div
                      className={`text-4xl font-bold ${getScoreColor(
                        result.atsScore
                      )}`}
                    >
                      {result.atsScore}%
                    </div>
                    <div
                      className={`inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-full text-sm ${getScoreBg(
                        result.atsScore
                      )} ${getScoreColor(result.atsScore)}`}
                    >
                      <CheckCircle className="w-4 h-4" />
                      Compatible ATS
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Points forts */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Points forts
                  </h3>
                  <ul className="space-y-2">
                    {result.strengths.map((strength, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-600"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Points à améliorer */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    Points à améliorer
                  </h3>
                  <ul className="space-y-2">
                    {result.weaknesses.map((weakness, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-600"
                      >
                        <XCircle className="w-4 h-4 text-amber-500 mt-1 flex-shrink-0" />
                        {weakness}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Mots-clés */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <List className="w-5 h-5 text-primary" />
                    Analyse des mots-clés
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Mots-clés présents
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {result.keywords.found.map((keyword) => (
                          <Badge
                            key={keyword}
                            className="bg-green-100 text-green-700"
                          >
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Mots-clés manquants
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {result.keywords.missing.map((keyword) => (
                          <Badge
                            key={keyword}
                            className="bg-red-100 text-red-700"
                          >
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Suggestions */}
              <Card className="bg-gradient-to-r from-primary to-blue-600 text-white">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Suggestions d&apos;amélioration
                  </h3>
                  <ul className="space-y-3">
                    {result.suggestions.map((suggestion, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-sm flex-shrink-0">
                          {index + 1}
                        </span>
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={handleApplySuggestions}
                    disabled={isApplyingSuggestions || suggestionsApplied}
                    className="w-full mt-6 bg-white text-primary hover:bg-blue-50 disabled:opacity-70"
                  >
                    {isApplyingSuggestions ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Application en cours...
                      </>
                    ) : suggestionsApplied ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Suggestions appliquées !
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Appliquer les suggestions automatiquement
                      </>
                    )}
                  </Button>
                  {suggestionsApplied && (
                    <p className="text-center text-sm mt-3 text-white/80">
                      Votre CV a été optimisé. Cliquez sur &quot;Télécharger CV Optimisé&quot; pour l&apos;exporter.
                    </p>
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
