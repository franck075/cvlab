"use client";

import { CVTemplateProps, formatDate } from "../types";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

/**
 * Classic Template
 * - Single column layout
 * - Traditional format preferred by recruiters
 * - No photo (ATS-friendly)
 * - Clean sections with horizontal lines
 * - Professional and timeless design
 */
export default function ClassicTemplate({
  data,
  customization,
  scale = 1,
  className = "",
}: CVTemplateProps) {
  const { personalInfo, summary, experiences, education, skills, languages, certifications } = data;
  const { primaryColor, fontFamily, fontSize } = customization;

  // Dimensions A4 en pixels (96 DPI)
  const A4_WIDTH = 794;
  const A4_HEIGHT = 1123;

  return (
    <div
      className={`bg-white p-8 ${className}`}
      style={{
        width: `${A4_WIDTH}px`,
        minHeight: `${A4_HEIGHT}px`,
        fontFamily: fontFamily,
        fontSize: `${fontSize}px`,
      }}
    >
      {/* Header */}
      <div className="text-center pb-3 mb-4 border-b-2" style={{ borderColor: primaryColor }}>
        <h1
          className="text-xl font-bold"
          style={{ color: primaryColor }}
        >
          {personalInfo.fullName || "Votre Nom"}
        </h1>
        {personalInfo.title && (
          <p className="text-[10px] text-gray-600 mt-0.5 uppercase tracking-wider">
            {personalInfo.title}
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-3 mt-2 text-[9px] text-gray-600">
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-3 h-3" style={{ color: primaryColor }} />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" style={{ color: primaryColor }} />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.address && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" style={{ color: primaryColor }} />
              {personalInfo.address}
            </span>
          )}
        </div>
        <div className="flex flex-wrap justify-center gap-3 mt-1 text-[9px] text-gray-600">
          {personalInfo.linkedin && (
            <span className="flex items-center gap-1">
              <Linkedin className="w-3 h-3" style={{ color: primaryColor }} />
              {personalInfo.linkedin}
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3" style={{ color: primaryColor }} />
              {personalInfo.website}
            </span>
          )}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-4">
          <h2
            className="text-[11px] font-bold uppercase tracking-wider mb-2 pb-1 border-b"
            style={{ color: primaryColor, borderColor: primaryColor }}
          >
            Profil Professionnel
          </h2>
          <p className="text-[9px] text-gray-700 leading-relaxed text-justify">
            {summary}
          </p>
        </div>
      )}

      {/* Experiences */}
      {experiences.length > 0 && (
        <div className="mb-4">
          <h2
            className="text-[11px] font-bold uppercase tracking-wider mb-2 pb-1 border-b"
            style={{ color: primaryColor, borderColor: primaryColor }}
          >
            Expérience Professionnelle
          </h2>
          <div className="space-y-3">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-[10px] font-bold text-gray-900">
                    {exp.title}
                  </h3>
                  <span className="text-[8px] text-gray-500">
                    {formatDate(exp.startDate, "long")} —{" "}
                    {exp.current ? "Présent" : formatDate(exp.endDate, "long")}
                  </span>
                </div>
                <p className="text-[9px] text-gray-700 font-medium">
                  {exp.company}
                  {exp.location && `, ${exp.location}`}
                </p>
                {exp.description && (
                  <p className="text-[9px] text-gray-600 mt-1 whitespace-pre-line leading-relaxed">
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
        <div className="mb-4">
          <h2
            className="text-[11px] font-bold uppercase tracking-wider mb-2 pb-1 border-b"
            style={{ color: primaryColor, borderColor: primaryColor }}
          >
            Formation
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-[10px] font-bold text-gray-900">
                    {edu.degree}
                  </h3>
                  <span className="text-[8px] text-gray-500">
                    {formatDate(edu.startDate, "long")} —{" "}
                    {formatDate(edu.endDate, "long")}
                  </span>
                </div>
                <p className="text-[9px] text-gray-700">
                  {edu.school}
                  {edu.location && `, ${edu.location}`}
                </p>
                {edu.description && (
                  <p className="text-[9px] text-gray-600 mt-0.5">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills & Languages in two columns */}
      <div className="grid grid-cols-2 gap-4">
        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h2
              className="text-[11px] font-bold uppercase tracking-wider mb-2 pb-1 border-b"
              style={{ color: primaryColor, borderColor: primaryColor }}
            >
              Compétences
            </h2>
            <div className="flex flex-wrap gap-1">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="text-[8px] px-1.5 py-0.5 rounded"
                  style={{
                    backgroundColor: `${primaryColor}15`,
                    color: primaryColor,
                  }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <div>
            <h2
              className="text-[11px] font-bold uppercase tracking-wider mb-2 pb-1 border-b"
              style={{ color: primaryColor, borderColor: primaryColor }}
            >
              Langues
            </h2>
            <div className="space-y-0.5">
              {languages.map((lang) => (
                <div
                  key={lang.id}
                  className="flex justify-between text-[9px]"
                >
                  <span className="text-gray-800">{lang.name}</span>
                  <span className="text-gray-500">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <div className="mt-4">
          <h2
            className="text-[11px] font-bold uppercase tracking-wider mb-2 pb-1 border-b"
            style={{ color: primaryColor, borderColor: primaryColor }}
          >
            Certifications
          </h2>
          <div className="space-y-1">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="flex justify-between text-[9px]"
              >
                <span className="text-gray-800 font-medium">{cert.name}</span>
                <span className="text-gray-500">
                  {cert.issuer} • {formatDate(cert.date, "short")}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
