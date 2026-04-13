"use client";

import { useMemo } from "react";
import { CVData, CVCustomization, TEMPLATES } from "./types";
import { getTemplateComponent } from "./templates";

interface CVPreviewProps {
  data: CVData;
  customization: CVCustomization;
  templateSlug: string;
  scale?: number;
  className?: string;
}

/**
 * CVPreview - Renders a CV using the appropriate template
 *
 * This component dynamically selects and renders the correct template
 * based on the templateSlug prop. It also handles scaling for preview.
 */
export default function CVPreview({
  data,
  customization,
  templateSlug,
  scale = 1,
  className = "",
}: CVPreviewProps) {
  // Get the template component
  const TemplateComponent = useMemo(() => {
    return getTemplateComponent(templateSlug);
  }, [templateSlug]);

  // Get template info
  const templateInfo = useMemo(() => {
    return TEMPLATES.find((t) => t.slug === templateSlug);
  }, [templateSlug]);

  if (!TemplateComponent) {
    return (
      <div
        className={`bg-gray-100 rounded-lg flex items-center justify-center ${className}`}
        style={{
          width: 210 * scale,
          height: 297 * scale,
        }}
      >
        <div className="text-center text-gray-500 p-4">
          <p className="font-medium">Template non trouvé</p>
          <p className="text-sm">Le template &quot;{templateSlug}&quot; n&apos;existe pas</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Premium badge */}
      {templateInfo?.isPremium && (
        <div className="absolute -top-2 -right-2 z-10 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[8px] font-bold px-2 py-0.5 rounded-full shadow-md">
          PREMIUM
        </div>
      )}

      {/* Template render */}
      <TemplateComponent
        data={data}
        customization={customization}
        scale={scale}
      />
    </div>
  );
}

// Default CV data for preview/demo purposes
export const defaultCVData: CVData = {
  personalInfo: {
    fullName: "Jean Dupont",
    email: "jean.dupont@email.com",
    phone: "+225 07 07 07 07 07",
    address: "Abidjan, Côte d'Ivoire",
    linkedin: "linkedin.com/in/jeandupont",
    website: "jeandupont.dev",
    photo: null,
    title: "Développeur Full-Stack Senior",
  },
  summary:
    "Développeur Full-Stack passionné avec 5 ans d'expérience dans la création d'applications web modernes. Expert en React, Node.js et bases de données PostgreSQL. Capacité à travailler en équipe et à livrer des solutions de qualité dans les délais impartis. Passionné par l'innovation et l'amélioration continue.",
  experiences: [
    {
      id: "1",
      title: "Développeur Full-Stack Senior",
      company: "TechCorp Africa",
      location: "Abidjan",
      startDate: "2022-01",
      endDate: "",
      current: true,
      description:
        "• Développement d'applications web avec React et Node.js\n• Gestion d'une équipe de 3 développeurs juniors\n• Optimisation des performances (temps de chargement réduit de 40%)\n• Mise en place de CI/CD avec GitHub Actions",
    },
    {
      id: "2",
      title: "Développeur Frontend",
      company: "StartupCI",
      location: "Abidjan",
      startDate: "2019-06",
      endDate: "2021-12",
      current: false,
      description:
        "• Création d'interfaces utilisateur responsives avec React\n• Intégration d'APIs REST et GraphQL\n• Collaboration étroite avec l'équipe design (Figma)",
    },
  ],
  education: [
    {
      id: "1",
      degree: "Master en Informatique",
      school: "Institut National Polytechnique",
      location: "Yamoussoukro",
      startDate: "2015-09",
      endDate: "2019-06",
      description: "Spécialisation en développement logiciel et systèmes distribués",
    },
  ],
  skills: [
    { id: "1", name: "React.js", level: 5 },
    { id: "2", name: "Node.js", level: 4 },
    { id: "3", name: "TypeScript", level: 4 },
    { id: "4", name: "PostgreSQL", level: 4 },
    { id: "5", name: "Git", level: 5 },
    { id: "6", name: "Docker", level: 3 },
  ],
  languages: [
    { id: "1", name: "Français", level: "Natif" },
    { id: "2", name: "Anglais", level: "Professionnel" },
  ],
  certifications: [
    {
      id: "1",
      name: "AWS Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2023-03",
    },
    {
      id: "2",
      name: "React Developer",
      issuer: "Meta",
      date: "2022-08",
    },
  ],
  projects: [],
  customSections: [],
};

// Default customization
export const defaultCustomization: CVCustomization = {
  primaryColor: "#0A66C2",
  secondaryColor: "#191919",
  fontFamily: "Inter",
  fontSize: 11,
  lineSpacing: 1.5,
  showPhoto: true,
  showSkillBars: true,
};
