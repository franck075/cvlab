"use client";

import { CVTemplateProps, formatDate, getSkillLevelPercent } from "../types";
import { Mail, Phone, MapPin, Linkedin, Globe, Circle } from "lucide-react";

/**
 * Creative Template (Premium)
 * - Bold and unique design
 * - Timeline-based experience section
 * - Circular photo with colored border
 * - Gradient header
 * - Perfect for creative professionals
 */
export default function CreativeTemplate({
  data,
  customization,
  scale = 1,
  className = "",
}: CVTemplateProps) {
  const { personalInfo, summary, experiences, education, skills, languages, projects } = data;
  const { primaryColor, secondaryColor, fontFamily, fontSize, showPhoto, showSkillBars } = customization;

  // Generate a lighter version of the primary color
  const lighterColor = `${primaryColor}20`;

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
      {/* Header with gradient */}
      <div
        className="p-6 text-white relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-10"
          style={{ backgroundColor: "white" }}
        />
        <div
          className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full opacity-10"
          style={{ backgroundColor: "white" }}
        />

        <div className="relative flex items-center gap-4">
          {/* Photo */}
          {showPhoto && (
            <div
              className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0"
              style={{ border: "3px solid rgba(255,255,255,0.5)" }}
            >
              {personalInfo.photo ? (
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.fullName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-white/20 flex items-center justify-center">
                  <span className="text-xl font-bold">
                    {personalInfo.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </span>
                </div>
              )}
            </div>
          )}

          <div>
            <h1 className="text-xl font-bold leading-tight">
              {personalInfo.fullName || "Votre Nom"}
            </h1>
            {personalInfo.title && (
              <p className="text-[10px] opacity-90 mt-0.5">
                {personalInfo.title}
              </p>
            )}
          </div>
        </div>

        {/* Contact in header */}
        <div className="relative flex flex-wrap gap-3 mt-4 text-[8px] opacity-90">
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-2.5 h-2.5" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-2.5 h-2.5" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.address && (
            <span className="flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5" />
              {personalInfo.address}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Summary */}
        {summary && (
          <div className="mb-5">
            <h2
              className="text-[11px] font-bold mb-2 flex items-center gap-1"
              style={{ color: primaryColor }}
            >
              <Circle
                className="w-2 h-2"
                fill={primaryColor}
                style={{ color: primaryColor }}
              />
              À propos de moi
            </h2>
            <p className="text-[9px] text-gray-700 leading-relaxed">
              {summary}
            </p>
          </div>
        )}

        <div className="grid grid-cols-5 gap-4">
          {/* Left Column - Main Content */}
          <div className="col-span-3">
            {/* Experience with Timeline */}
            {experiences.length > 0 && (
              <div className="mb-5">
                <h2
                  className="text-[11px] font-bold mb-3 flex items-center gap-1"
                  style={{ color: primaryColor }}
                >
                  <Circle
                    className="w-2 h-2"
                    fill={primaryColor}
                    style={{ color: primaryColor }}
                  />
                  Parcours Professionnel
                </h2>
                <div className="relative">
                  {/* Timeline line */}
                  <div
                    className="absolute left-[3px] top-1 bottom-1 w-0.5"
                    style={{ backgroundColor: lighterColor }}
                  />

                  <div className="space-y-3">
                    {experiences.map((exp) => (
                      <div key={exp.id} className="relative pl-4">
                        {/* Timeline dot */}
                        <div
                          className="absolute left-0 top-1 w-2 h-2 rounded-full"
                          style={{ backgroundColor: primaryColor }}
                        />

                        <div className="flex justify-between items-baseline">
                          <h3 className="text-[10px] font-bold text-gray-900">
                            {exp.title}
                          </h3>
                          <span
                            className="text-[7px] px-1.5 py-0.5 rounded-full"
                            style={{ backgroundColor: lighterColor, color: primaryColor }}
                          >
                            {formatDate(exp.startDate, "short")} -{" "}
                            {exp.current ? "Présent" : formatDate(exp.endDate, "short")}
                          </span>
                        </div>
                        <p className="text-[9px] font-medium" style={{ color: primaryColor }}>
                          {exp.company}
                        </p>
                        {exp.description && (
                          <p className="text-[8px] text-gray-600 mt-1 whitespace-pre-line leading-relaxed">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Education */}
            {education.length > 0 && (
              <div>
                <h2
                  className="text-[11px] font-bold mb-2 flex items-center gap-1"
                  style={{ color: primaryColor }}
                >
                  <Circle
                    className="w-2 h-2"
                    fill={primaryColor}
                    style={{ color: primaryColor }}
                  />
                  Formation
                </h2>
                <div className="space-y-2">
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="p-2 rounded-lg"
                      style={{ backgroundColor: lighterColor }}
                    >
                      <h3 className="text-[9px] font-bold text-gray-900">
                        {edu.degree}
                      </h3>
                      <p className="text-[8px] text-gray-600">
                        {edu.school} • {formatDate(edu.endDate, "short")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Skills & Languages */}
          <div className="col-span-2">
            {/* Skills */}
            {skills.length > 0 && (
              <div className="mb-4">
                <h2
                  className="text-[11px] font-bold mb-2 flex items-center gap-1"
                  style={{ color: primaryColor }}
                >
                  <Circle
                    className="w-2 h-2"
                    fill={primaryColor}
                    style={{ color: primaryColor }}
                  />
                  Compétences
                </h2>
                <div className="space-y-2">
                  {skills.map((skill) => (
                    <div key={skill.id}>
                      <div className="flex justify-between text-[8px] mb-0.5">
                        <span className="text-gray-800">{skill.name}</span>
                        <span className="text-gray-500">{skill.level * 20}%</span>
                      </div>
                      {showSkillBars && (
                        <div
                          className="h-1.5 rounded-full overflow-hidden"
                          style={{ backgroundColor: lighterColor }}
                        >
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${getSkillLevelPercent(skill.level)}%`,
                              backgroundColor: primaryColor,
                            }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Languages */}
            {languages.length > 0 && (
              <div className="mb-4">
                <h2
                  className="text-[11px] font-bold mb-2 flex items-center gap-1"
                  style={{ color: primaryColor }}
                >
                  <Circle
                    className="w-2 h-2"
                    fill={primaryColor}
                    style={{ color: primaryColor }}
                  />
                  Langues
                </h2>
                <div className="space-y-1">
                  {languages.map((lang) => (
                    <div
                      key={lang.id}
                      className="flex justify-between text-[9px] p-1.5 rounded"
                      style={{ backgroundColor: lighterColor }}
                    >
                      <span className="font-medium">{lang.name}</span>
                      <span style={{ color: primaryColor }}>{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Links */}
            <div>
              <h2
                className="text-[11px] font-bold mb-2 flex items-center gap-1"
                style={{ color: primaryColor }}
              >
                <Circle
                  className="w-2 h-2"
                  fill={primaryColor}
                  style={{ color: primaryColor }}
                />
                Liens
              </h2>
              <div className="space-y-1 text-[8px]">
                {personalInfo.linkedin && (
                  <div className="flex items-center gap-1 text-gray-700">
                    <Linkedin className="w-3 h-3" style={{ color: primaryColor }} />
                    <span className="break-all">{personalInfo.linkedin}</span>
                  </div>
                )}
                {personalInfo.website && (
                  <div className="flex items-center gap-1 text-gray-700">
                    <Globe className="w-3 h-3" style={{ color: primaryColor }} />
                    <span className="break-all">{personalInfo.website}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
