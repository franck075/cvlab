"use client";

import { CVTemplateProps, formatDate } from "../types";

/**
 * Minimal Template
 * - Ultra-clean single column layout
 * - No icons, minimal graphical elements
 * - Focus on typography and whitespace
 * - Maximum ATS compatibility
 * - Perfect for content-first approach
 */
export default function MinimalTemplate({
  data,
  customization,
  scale = 1,
  className = "",
}: CVTemplateProps) {
  const { personalInfo, summary, experiences, education, skills, languages } = data;
  const { primaryColor, fontFamily, fontSize, lineSpacing } = customization;

  // Dimensions A4 en pixels (96 DPI)
  const A4_WIDTH = 794;
  const A4_HEIGHT = 1123;

  return (
    <div
      className={`bg-white p-10 ${className}`}
      style={{
        width: `${A4_WIDTH}px`,
        minHeight: `${A4_HEIGHT}px`,
        fontFamily: fontFamily,
        fontSize: `${fontSize}px`,
        lineHeight: lineSpacing,
      }}
    >
      {/* Header - Simple and elegant */}
      <div className="mb-6">
        <h1
          className="text-2xl font-light tracking-wide"
          style={{ color: primaryColor }}
        >
          {personalInfo.fullName || "Votre Nom"}
        </h1>
        {personalInfo.title && (
          <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-[0.2em]">
            {personalInfo.title}
          </p>
        )}
        <div className="mt-3 text-[9px] text-gray-600 space-y-0.5">
          <div className="flex flex-wrap gap-4">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.address && <span>{personalInfo.address}</span>}
          </div>
          <div className="flex flex-wrap gap-4">
            {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        </div>
      </div>

      {/* Thin separator line */}
      <div
        className="h-px mb-6"
        style={{ backgroundColor: primaryColor, opacity: 0.3 }}
      />

      {/* Summary */}
      {summary && (
        <div className="mb-6">
          <p className="text-[9px] text-gray-700 leading-relaxed">
            {summary}
          </p>
        </div>
      )}

      {/* Experiences */}
      {experiences.length > 0 && (
        <div className="mb-6">
          <h2
            className="text-[10px] uppercase tracking-[0.15em] font-medium mb-3"
            style={{ color: primaryColor }}
          >
            Expérience
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="text-[10px] font-medium text-gray-900">
                    {exp.title}
                  </h3>
                  <span className="text-[8px] text-gray-400">
                    {formatDate(exp.startDate, "short")} —{" "}
                    {exp.current ? "Présent" : formatDate(exp.endDate, "short")}
                  </span>
                </div>
                <p className="text-[9px] text-gray-500 mb-1">
                  {exp.company}
                  {exp.location && ` · ${exp.location}`}
                </p>
                {exp.description && (
                  <p className="text-[9px] text-gray-600 whitespace-pre-line leading-relaxed">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2
            className="text-[10px] uppercase tracking-[0.15em] font-medium mb-3"
            style={{ color: primaryColor }}
          >
            Formation
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="text-[10px] font-medium text-gray-900">
                    {edu.degree}
                  </h3>
                  <span className="text-[8px] text-gray-400">
                    {formatDate(edu.endDate, "short")}
                  </span>
                </div>
                <p className="text-[9px] text-gray-500">
                  {edu.school}
                  {edu.location && ` · ${edu.location}`}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills - Simple inline list */}
      {skills.length > 0 && (
        <div className="mb-6">
          <h2
            className="text-[10px] uppercase tracking-[0.15em] font-medium mb-2"
            style={{ color: primaryColor }}
          >
            Compétences
          </h2>
          <p className="text-[9px] text-gray-700">
            {skills.map((s) => s.name).join(" · ")}
          </p>
        </div>
      )}

      {/* Languages - Simple inline list */}
      {languages.length > 0 && (
        <div>
          <h2
            className="text-[10px] uppercase tracking-[0.15em] font-medium mb-2"
            style={{ color: primaryColor }}
          >
            Langues
          </h2>
          <p className="text-[9px] text-gray-700">
            {languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
          </p>
        </div>
      )}
    </div>
  );
}
