"use client";

import { CVTemplateProps, formatDate } from "../types";
import { Mail, Phone, MapPin, Linkedin, Globe, Award, Briefcase, GraduationCap } from "lucide-react";

/**
 * Executive Template (Premium)
 * - Premium design for leadership and senior positions
 * - Elegant typography and spacing
 * - Photo support with professional styling
 * - Emphasis on achievements and leadership
 * - Sophisticated color scheme
 */
export default function ExecutiveTemplate({
  data,
  customization,
  scale = 1,
  className = "",
}: CVTemplateProps) {
  const { personalInfo, summary, experiences, education, skills, languages, certifications } = data;
  const { primaryColor, secondaryColor, fontFamily, fontSize, showPhoto } = customization;

  // Dimensions A4 en pixels (96 DPI)
  const A4_WIDTH = 794;
  const A4_HEIGHT = 1123;

  return (
    <div
      className={`bg-white overflow-hidden ${className}`}
      style={{
        width: `${A4_WIDTH}px`,
        minHeight: `${A4_HEIGHT}px`,
        fontFamily: fontFamily,
        fontSize: `${fontSize}px`,
      }}
    >
      {/* Top accent bar */}
      <div
        className="h-2"
        style={{ backgroundColor: primaryColor }}
      />

      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b" style={{ borderColor: `${primaryColor}30` }}>
        <div className="flex gap-4">
          {/* Photo */}
          {showPhoto && (
            <div
              className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 shadow-md"
              style={{ border: `2px solid ${primaryColor}` }}
            >
              {personalInfo.photo ? (
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.fullName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center text-white text-xl font-bold"
                  style={{ backgroundColor: primaryColor }}
                >
                  {personalInfo.fullName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </div>
              )}
            </div>
          )}

          <div className="flex-1">
            <h1
              className="text-2xl font-bold tracking-tight"
              style={{ color: secondaryColor }}
            >
              {personalInfo.fullName || "Votre Nom"}
            </h1>
            {personalInfo.title && (
              <p
                className="text-[11px] font-medium mt-0.5"
                style={{ color: primaryColor }}
              >
                {personalInfo.title}
              </p>
            )}
            <div className="flex flex-wrap gap-3 mt-2 text-[8px] text-gray-600">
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
            <div className="flex flex-wrap gap-3 mt-1 text-[8px] text-gray-600">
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
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Executive Summary */}
        {summary && (
          <div className="mb-5">
            <h2
              className="text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-2"
              style={{ color: primaryColor }}
            >
              <Award className="w-4 h-4" />
              Profil Exécutif
            </h2>
            <p
              className="text-[9px] leading-relaxed text-gray-700 pl-6 border-l-2"
              style={{ borderColor: primaryColor }}
            >
              {summary}
            </p>
          </div>
        )}

        {/* Leadership Experience */}
        {experiences.length > 0 && (
          <div className="mb-5">
            <h2
              className="text-[11px] font-bold uppercase tracking-wider mb-3 flex items-center gap-2"
              style={{ color: primaryColor }}
            >
              <Briefcase className="w-4 h-4" />
              Expérience de Direction
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative pl-6">
                  {/* Decorative element */}
                  <div
                    className="absolute left-0 top-0 w-1 h-full rounded-full"
                    style={{ backgroundColor: `${primaryColor}30` }}
                  />
                  <div
                    className="absolute left-0 top-0 w-1 h-4 rounded-full"
                    style={{ backgroundColor: primaryColor }}
                  />

                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h3 className="text-[10px] font-bold" style={{ color: secondaryColor }}>
                        {exp.title}
                      </h3>
                      <p
                        className="text-[9px] font-medium"
                        style={{ color: primaryColor }}
                      >
                        {exp.company}
                        {exp.location && ` • ${exp.location}`}
                      </p>
                    </div>
                    <span
                      className="text-[8px] px-2 py-0.5 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor: `${primaryColor}15`,
                        color: primaryColor,
                      }}
                    >
                      {formatDate(exp.startDate, "short")} -{" "}
                      {exp.current ? "Présent" : formatDate(exp.endDate, "short")}
                    </span>
                  </div>
                  {exp.description && (
                    <div className="text-[8px] text-gray-600 mt-1.5 whitespace-pre-line leading-relaxed">
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Two columns for Education, Skills, and Languages */}
        <div className="grid grid-cols-2 gap-5">
          {/* Left Column */}
          <div>
            {/* Education */}
            {education.length > 0 && (
              <div className="mb-4">
                <h2
                  className="text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-2"
                  style={{ color: primaryColor }}
                >
                  <GraduationCap className="w-4 h-4" />
                  Formation
                </h2>
                <div className="space-y-2">
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="p-2 rounded-lg"
                      style={{ backgroundColor: `${primaryColor}08` }}
                    >
                      <h3 className="text-[9px] font-bold" style={{ color: secondaryColor }}>
                        {edu.degree}
                      </h3>
                      <p className="text-[8px] text-gray-600">
                        {edu.school}
                      </p>
                      <p className="text-[7px] text-gray-500">
                        {formatDate(edu.endDate, "long")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <div>
                <h2
                  className="text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-2"
                  style={{ color: primaryColor }}
                >
                  <Award className="w-4 h-4" />
                  Certifications
                </h2>
                <div className="space-y-1">
                  {certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="text-[8px] p-1.5 rounded border-l-2"
                      style={{ borderColor: primaryColor, backgroundColor: `${primaryColor}05` }}
                    >
                      <span className="font-medium">{cert.name}</span>
                      <span className="text-gray-500"> - {cert.issuer}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div>
            {/* Core Competencies */}
            {skills.length > 0 && (
              <div className="mb-4">
                <h2
                  className="text-[11px] font-bold uppercase tracking-wider mb-2"
                  style={{ color: primaryColor }}
                >
                  Compétences Clés
                </h2>
                <div className="flex flex-wrap gap-1">
                  {skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="text-[8px] px-2 py-1 rounded-md"
                      style={{
                        backgroundColor: secondaryColor,
                        color: "white",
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
                  className="text-[11px] font-bold uppercase tracking-wider mb-2"
                  style={{ color: primaryColor }}
                >
                  Langues
                </h2>
                <div className="space-y-1">
                  {languages.map((lang) => (
                    <div
                      key={lang.id}
                      className="flex justify-between items-center text-[9px]"
                    >
                      <span className="font-medium" style={{ color: secondaryColor }}>
                        {lang.name}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded text-[8px]"
                        style={{
                          backgroundColor: `${primaryColor}15`,
                          color: primaryColor,
                        }}
                      >
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom accent bar */}
      <div
        className="h-1 mt-auto"
        style={{ backgroundColor: primaryColor }}
      />
    </div>
  );
}
