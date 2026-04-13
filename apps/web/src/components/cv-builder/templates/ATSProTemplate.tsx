"use client";

import { CVTemplateProps, formatDate } from "../types";

/**
 * ATS Pro Template
 * - 100% ATS (Applicant Tracking System) compatible
 * - Simple, clean structure with no graphics
 * - Standard formatting that parses perfectly
 * - Keyword-optimized layout
 * - No columns, tables, or complex layouts
 * - Maximum machine readability
 */
export default function ATSProTemplate({
  data,
  customization,
  scale = 1,
  className = "",
}: CVTemplateProps) {
  const { personalInfo, summary, experiences, education, skills, languages, certifications } = data;
  const { fontFamily, fontSize, lineSpacing } = customization;

  // ATS uses black text only for maximum compatibility
  const textColor = "#1f2937"; // gray-800

  // Dimensions A4 en pixels (96 DPI)
  const A4_WIDTH = 794;
  const A4_HEIGHT = 1123;

  return (
    <div
      className={`bg-white p-10 ${className}`}
      style={{
        width: `${A4_WIDTH}px`,
        minHeight: `${A4_HEIGHT}px`,
        fontFamily: `${fontFamily}, Arial, sans-serif`, // Always fallback to Arial for ATS
        fontSize: `${fontSize}px`,
        lineHeight: lineSpacing,
        color: textColor,
      }}
    >
      {/* Header - Name and Contact (simple, no formatting) */}
      <div className="text-center mb-6">
        <h1 className="text-xl font-bold uppercase mb-2">
          {personalInfo.fullName || "VOTRE NOM"}
        </h1>
        {personalInfo.title && (
          <p className="text-[11px] mb-2">
            {personalInfo.title}
          </p>
        )}
        <div className="text-[9px] space-y-0.5">
          <p>
            {[
              personalInfo.email,
              personalInfo.phone,
              personalInfo.address,
            ]
              .filter(Boolean)
              .join(" | ")}
          </p>
          <p>
            {[personalInfo.linkedin, personalInfo.website]
              .filter(Boolean)
              .join(" | ")}
          </p>
        </div>
      </div>

      {/* Horizontal line separator */}
      <hr className="border-gray-400 mb-4" />

      {/* Professional Summary */}
      {summary && (
        <div className="mb-5">
          <h2 className="text-[11px] font-bold uppercase mb-2 border-b border-gray-400 pb-1">
            RÉSUMÉ PROFESSIONNEL
          </h2>
          <p className="text-[9px] leading-relaxed">
            {summary}
          </p>
        </div>
      )}

      {/* Professional Experience */}
      {experiences.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[11px] font-bold uppercase mb-2 border-b border-gray-400 pb-1">
            EXPÉRIENCE PROFESSIONNELLE
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="text-[10px] font-bold">
                      {exp.title}
                    </h3>
                    <p className="text-[9px]">
                      {exp.company}
                      {exp.location && `, ${exp.location}`}
                    </p>
                  </div>
                  <p className="text-[9px] text-right flex-shrink-0">
                    {formatDate(exp.startDate, "long")} -{" "}
                    {exp.current ? "Présent" : formatDate(exp.endDate, "long")}
                  </p>
                </div>
                {exp.description && (
                  <div className="text-[9px] leading-relaxed whitespace-pre-line mt-1">
                    {exp.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[11px] font-bold uppercase mb-2 border-b border-gray-400 pb-1">
            FORMATION
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-[10px] font-bold">
                      {edu.degree}
                    </h3>
                    <p className="text-[9px]">
                      {edu.school}
                      {edu.location && `, ${edu.location}`}
                    </p>
                  </div>
                  <p className="text-[9px] text-right flex-shrink-0">
                    {formatDate(edu.startDate, "long")} -{" "}
                    {formatDate(edu.endDate, "long")}
                  </p>
                </div>
                {edu.description && (
                  <p className="text-[9px] mt-0.5">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills - Simple comma-separated list for ATS parsing */}
      {skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[11px] font-bold uppercase mb-2 border-b border-gray-400 pb-1">
            COMPÉTENCES TECHNIQUES
          </h2>
          <p className="text-[9px] leading-relaxed">
            {skills.map((skill) => skill.name).join(", ")}
          </p>
        </div>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[11px] font-bold uppercase mb-2 border-b border-gray-400 pb-1">
            LANGUES
          </h2>
          <p className="text-[9px]">
            {languages.map((lang) => `${lang.name}: ${lang.level}`).join(" | ")}
          </p>
        </div>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <div>
          <h2 className="text-[11px] font-bold uppercase mb-2 border-b border-gray-400 pb-1">
            CERTIFICATIONS
          </h2>
          <div className="space-y-1">
            {certifications.map((cert) => (
              <p key={cert.id} className="text-[9px]">
                <span className="font-medium">{cert.name}</span>
                {cert.issuer && ` - ${cert.issuer}`}
                {cert.date && ` (${formatDate(cert.date, "short")})`}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* ATS Tips Footer - Visible only in editor, hidden in export */}
      <div className="mt-8 pt-4 border-t border-dashed border-gray-300 print:hidden">
        <p className="text-[7px] text-gray-400 text-center italic">
          Ce template est optimisé pour les systèmes ATS. Format simple, sans graphiques,
          compatible avec tous les logiciels de recrutement.
        </p>
      </div>
    </div>
  );
}
