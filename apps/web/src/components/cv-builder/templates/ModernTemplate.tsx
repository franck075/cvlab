"use client";

import { CVTemplateProps, formatDate, getSkillLevelPercent } from "../types";
import { Mail, Phone, MapPin, Linkedin, Globe, Calendar, Award, FolderOpen, Heart } from "lucide-react";

/**
 * Modern Template - Optimisé selon les normes RH professionnelles
 *
 * STANDARDS TYPOGRAPHIQUES APPLIQUÉS:
 * - Taille titre principal: 26-28px (nom)
 * - Taille sous-titre: 14-15px (titre professionnel)
 * - Taille titres sections: 13-14px (uppercase avec letter-spacing)
 * - Taille corps de texte: 11-12px
 * - Line-height: 1.5-1.7 pour une meilleure lisibilité
 * - Letter-spacing: 0.5-1.5px pour les titres
 * - Espacement entre sections: 20-24px
 * - Marges intérieures: 24-32px
 */
export default function ModernTemplate({
  data,
  customization,
  scale = 1,
  className = "",
}: CVTemplateProps) {
  const { personalInfo, summary, experiences, education, skills, languages, certifications, projects, customSections } = data;
  const { primaryColor, fontFamily, fontSize, showPhoto, showSkillBars } = customization;

  // Dimensions A4 en pixels (96 DPI)
  const A4_WIDTH = 794;
  const A4_HEIGHT = 1123;

  // Facteur d'ajustement de taille basé sur fontSize (base 12px)
  const sizeFactor = fontSize / 12;

  return (
    <div
      className={`bg-white ${className}`}
      style={{
        width: `${A4_WIDTH}px`,
        minHeight: `${A4_HEIGHT}px`,
        fontFamily: `${fontFamily}, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
        fontSize: `${fontSize}px`,
        lineHeight: 1.6,
        letterSpacing: '0.01em',
      }}
    >
      <div className="flex" style={{ minHeight: `${A4_HEIGHT}px` }}>
        {/* Left Sidebar - Colonne latérale avec informations de contact */}
        <div
          className="text-white"
          style={{
            backgroundColor: primaryColor,
            width: "35%",
            minHeight: `${A4_HEIGHT}px`,
            padding: '28px 24px',
          }}
        >
          {/* Photo */}
          {showPhoto && (
            <div className="flex justify-center" style={{ marginBottom: '24px' }}>
              <div
                className="rounded-full bg-white/20 flex items-center justify-center overflow-hidden"
                style={{
                  width: '120px',
                  height: '120px',
                  border: "4px solid rgba(255,255,255,0.5)"
                }}
              >
                {personalInfo.photo ? (
                  <img
                    src={personalInfo.photo}
                    alt={personalInfo.fullName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span style={{ fontSize: '32px', fontWeight: 700 }}>
                    {personalInfo.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Contact */}
          <div style={{ marginBottom: '28px' }}>
            <h3 style={{
              fontSize: '13px',
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              fontWeight: 600,
              marginBottom: '16px',
              opacity: 0.95,
              borderBottom: '1px solid rgba(255,255,255,0.3)',
              paddingBottom: '8px'
            }}>
              Contact
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {personalInfo.email && (
                <div className="flex items-center gap-3" style={{ fontSize: '12px', lineHeight: 1.5 }}>
                  <Mail className="flex-shrink-0" style={{ width: '16px', height: '16px' }} />
                  <span style={{ wordBreak: 'break-all' }}>{personalInfo.email}</span>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-3" style={{ fontSize: '12px', lineHeight: 1.5 }}>
                  <Phone className="flex-shrink-0" style={{ width: '16px', height: '16px' }} />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
              {personalInfo.address && (
                <div className="flex items-center gap-3" style={{ fontSize: '12px', lineHeight: 1.5 }}>
                  <MapPin className="flex-shrink-0" style={{ width: '16px', height: '16px' }} />
                  <span>{personalInfo.address}</span>
                </div>
              )}
              {personalInfo.linkedin && (
                <div className="flex items-center gap-3" style={{ fontSize: '12px', lineHeight: 1.5 }}>
                  <Linkedin className="flex-shrink-0" style={{ width: '16px', height: '16px' }} />
                  <span style={{ wordBreak: 'break-all' }}>{personalInfo.linkedin}</span>
                </div>
              )}
              {personalInfo.website && (
                <div className="flex items-center gap-3" style={{ fontSize: '12px', lineHeight: 1.5 }}>
                  <Globe className="flex-shrink-0" style={{ width: '16px', height: '16px' }} />
                  <span style={{ wordBreak: 'break-all' }}>{personalInfo.website}</span>
                </div>
              )}
            </div>
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div style={{ marginBottom: '28px' }}>
              <h3 style={{
                fontSize: '13px',
                textTransform: 'uppercase',
                letterSpacing: '1.5px',
                fontWeight: 600,
                marginBottom: '16px',
                opacity: 0.95,
                borderBottom: '1px solid rgba(255,255,255,0.3)',
                paddingBottom: '8px'
              }}>
                Compétences
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {skills.map((skill) => (
                  <div key={skill.id}>
                    <div style={{ fontSize: '12px', marginBottom: '6px', fontWeight: 500 }}>
                      {skill.name}
                    </div>
                    {showSkillBars && (
                      <div style={{
                        height: '6px',
                        background: 'rgba(255,255,255,0.3)',
                        borderRadius: '3px',
                        overflow: 'hidden'
                      }}>
                        <div
                          style={{
                            height: '100%',
                            background: 'white',
                            borderRadius: '3px',
                            width: `${getSkillLevelPercent(skill.level)}%`,
                            transition: 'width 0.3s ease'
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
            <div style={{ marginBottom: '28px' }}>
              <h3 style={{
                fontSize: '13px',
                textTransform: 'uppercase',
                letterSpacing: '1.5px',
                fontWeight: 600,
                marginBottom: '16px',
                opacity: 0.95,
                borderBottom: '1px solid rgba(255,255,255,0.3)',
                paddingBottom: '8px'
              }}>
                Langues
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between" style={{ fontSize: '12px' }}>
                    <span style={{ fontWeight: 500 }}>{lang.name}</span>
                    <span style={{ opacity: 0.85, fontStyle: 'italic' }}>{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Content - Contenu principal */}
        <div className="flex-1" style={{ padding: '28px 28px 28px 32px' }}>
          {/* Header - Nom et titre professionnel */}
          <div style={{
            marginBottom: '24px',
            paddingBottom: '16px',
            borderBottom: `3px solid ${primaryColor}`
          }}>
            <h1 style={{
              fontSize: '28px',
              fontWeight: 700,
              color: primaryColor,
              letterSpacing: '-0.5px',
              lineHeight: 1.2,
              margin: 0
            }}>
              {personalInfo.fullName || "Votre Nom"}
            </h1>
            {personalInfo.title && (
              <p style={{
                fontSize: '15px',
                color: '#4B5563',
                marginTop: '8px',
                fontWeight: 500,
                letterSpacing: '0.3px'
              }}>
                {personalInfo.title}
              </p>
            )}
          </div>

          {/* Summary - Profil professionnel */}
          {summary && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{
                fontSize: '13px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1.2px',
                color: primaryColor,
                marginBottom: '12px',
                paddingBottom: '6px',
                borderBottom: `1px solid ${primaryColor}30`
              }}>
                Profil
              </h2>
              <p style={{
                fontSize: '12px',
                color: '#374151',
                lineHeight: 1.7,
                textAlign: 'justify'
              }}>
                {summary}
              </p>
            </div>
          )}

          {/* Experiences - Parcours professionnel */}
          {experiences.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{
                fontSize: '13px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1.2px',
                color: primaryColor,
                marginBottom: '16px',
                paddingBottom: '6px',
                borderBottom: `1px solid ${primaryColor}30`
              }}>
                Expériences Professionnelles
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {experiences.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 style={{
                          fontSize: '14px',
                          fontWeight: 600,
                          color: '#111827',
                          marginBottom: '4px',
                          letterSpacing: '0.2px'
                        }}>
                          {exp.title}
                        </h3>
                        <p style={{
                          fontSize: '12px',
                          color: '#6B7280',
                          fontWeight: 500
                        }}>
                          {exp.company}
                          {exp.location && ` • ${exp.location}`}
                        </p>
                      </div>
                      <div className="flex items-center gap-1" style={{
                        fontSize: '11px',
                        color: '#9CA3AF',
                        whiteSpace: 'nowrap',
                        fontWeight: 500
                      }}>
                        <Calendar style={{ width: '12px', height: '12px' }} />
                        <span>
                          {formatDate(exp.startDate, "short")} -{" "}
                          {exp.current ? "Présent" : formatDate(exp.endDate, "short")}
                        </span>
                      </div>
                    </div>
                    {exp.description && (
                      <p style={{
                        fontSize: '11.5px',
                        color: '#4B5563',
                        marginTop: '10px',
                        whiteSpace: 'pre-line',
                        lineHeight: 1.65,
                        paddingLeft: '12px',
                        borderLeft: `2px solid ${primaryColor}40`
                      }}>
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education - Formation */}
          {education.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{
                fontSize: '13px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1.2px',
                color: primaryColor,
                marginBottom: '16px',
                paddingBottom: '6px',
                borderBottom: `1px solid ${primaryColor}30`
              }}>
                Formation
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 style={{
                          fontSize: '14px',
                          fontWeight: 600,
                          color: '#111827',
                          marginBottom: '4px',
                          letterSpacing: '0.2px'
                        }}>
                          {edu.degree}
                        </h3>
                        <p style={{
                          fontSize: '12px',
                          color: '#6B7280',
                          fontWeight: 500
                        }}>
                          {edu.school}
                          {edu.location && ` • ${edu.location}`}
                        </p>
                      </div>
                      <div style={{
                        fontSize: '11px',
                        color: '#9CA3AF',
                        fontWeight: 500
                      }}>
                        {formatDate(edu.startDate, "short")} -{" "}
                        {formatDate(edu.endDate, "short")}
                      </div>
                    </div>
                    {edu.description && (
                      <p style={{
                        fontSize: '11.5px',
                        color: '#6B7280',
                        marginTop: '6px',
                        lineHeight: 1.6
                      }}>
                        {edu.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{
                fontSize: '13px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1.2px',
                color: primaryColor,
                marginBottom: '14px',
                paddingBottom: '6px',
                borderBottom: `1px solid ${primaryColor}30`,
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Award style={{ width: '16px', height: '16px' }} />
                Certifications
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {certifications.map((cert) => (
                  <div key={cert.id} className="flex justify-between items-start">
                    <div>
                      <h3 style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#111827',
                        marginBottom: '2px'
                      }}>
                        {cert.name}
                      </h3>
                      <p style={{ fontSize: '11.5px', color: '#6B7280' }}>
                        {cert.issuer}
                      </p>
                    </div>
                    {cert.date && (
                      <div style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: 500 }}>
                        {formatDate(cert.date, "short")}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{
                fontSize: '13px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1.2px',
                color: primaryColor,
                marginBottom: '14px',
                paddingBottom: '6px',
                borderBottom: `1px solid ${primaryColor}30`,
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <FolderOpen style={{ width: '16px', height: '16px' }} />
                Projets
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {projects.map((project) => (
                  <div key={project.id}>
                    <h3 style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: '#111827',
                      marginBottom: '4px'
                    }}>
                      {project.name}
                    </h3>
                    {project.description && (
                      <p style={{
                        fontSize: '11.5px',
                        color: '#6B7280',
                        marginTop: '4px',
                        lineHeight: 1.6
                      }}>
                        {project.description}
                      </p>
                    )}
                    {project.technologies && project.technologies.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            style={{
                              fontSize: '10px',
                              padding: '3px 10px',
                              borderRadius: '12px',
                              backgroundColor: `${primaryColor}15`,
                              color: primaryColor,
                              fontWeight: 500
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Custom Sections - Centres d'intérêt, Bénévolat, etc. */}
          {customSections && customSections.map((section) => (
            section.items && section.items.length > 0 && (
              <div key={section.id} style={{ marginBottom: '24px' }}>
                <h2 style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '1.2px',
                  color: primaryColor,
                  marginBottom: '14px',
                  paddingBottom: '6px',
                  borderBottom: `1px solid ${primaryColor}30`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Heart style={{ width: '16px', height: '16px' }} />
                  {section.title}
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {section.items.map((item) => (
                    <div key={item.id}>
                      <h3 style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#111827',
                        marginBottom: '2px'
                      }}>
                        {item.title}
                      </h3>
                      {item.description && (
                        <p style={{
                          fontSize: '11.5px',
                          color: '#6B7280',
                          lineHeight: 1.6
                        }}>
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
}
