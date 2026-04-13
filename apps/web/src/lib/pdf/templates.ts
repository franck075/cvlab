// PDF HTML Templates for CV Generation

import { CVPDFData } from "./types";

/**
 * Format date for display
 */
function formatDate(dateStr?: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const months = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

/**
 * Generate common CSS for all templates
 */
function getBaseStyles(cv: CVPDFData): string {
  return `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: ${cv.fontFamily}, 'Helvetica Neue', Arial, sans-serif;
      font-size: ${cv.fontSize}pt;
      line-height: ${cv.lineSpacing};
      color: #333;
      background: white;
    }

    .page {
      width: 210mm;
      min-height: 297mm;
      padding: 15mm;
      background: white;
    }

    h1 { font-size: 24pt; color: ${cv.primaryColor}; margin-bottom: 5mm; }
    h2 { font-size: 14pt; color: ${cv.primaryColor}; margin-bottom: 3mm; border-bottom: 1px solid ${cv.primaryColor}; padding-bottom: 2mm; }
    h3 { font-size: 12pt; color: ${cv.secondaryColor}; margin-bottom: 2mm; }

    .section { margin-bottom: 8mm; }
    .item { margin-bottom: 4mm; }

    .text-primary { color: ${cv.primaryColor}; }
    .text-secondary { color: ${cv.secondaryColor}; }
    .text-muted { color: #666; }

    .flex { display: flex; }
    .justify-between { justify-content: space-between; }
    .items-center { align-items: center; }
    .gap-2 { gap: 2mm; }
    .gap-4 { gap: 4mm; }

    .skill-tag {
      display: inline-block;
      background: ${cv.primaryColor}15;
      color: ${cv.primaryColor};
      padding: 1mm 3mm;
      border-radius: 2mm;
      font-size: 9pt;
      margin: 1mm;
    }

    .photo {
      width: 35mm;
      height: 35mm;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid ${cv.primaryColor};
    }

    ul { margin-left: 5mm; }
    li { margin-bottom: 1mm; }

    a { color: ${cv.primaryColor}; text-decoration: none; }
  `;
}

/**
 * Modern Template - Two column layout with photo
 */
export function generateModernTemplate(cv: CVPDFData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        ${getBaseStyles(cv)}

        .container { display: flex; gap: 10mm; }
        .sidebar { width: 70mm; background: ${cv.primaryColor}10; padding: 5mm; border-radius: 3mm; }
        .main { flex: 1; }

        .sidebar h2 { font-size: 11pt; border: none; padding-bottom: 0; }
        .sidebar .section { margin-bottom: 6mm; }

        .skill-bar {
          height: 4mm;
          background: #e0e0e0;
          border-radius: 2mm;
          margin-top: 1mm;
        }
        .skill-bar-fill {
          height: 100%;
          background: ${cv.primaryColor};
          border-radius: 2mm;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 2mm;
          margin-bottom: 2mm;
          font-size: 9pt;
        }
      </style>
    </head>
    <body>
      <div class="page">
        <div class="container">
          <!-- Sidebar -->
          <div class="sidebar">
            ${cv.personalInfo.photo ? `<img src="${cv.personalInfo.photo}" class="photo" alt="Photo" />` : ""}

            <div class="section">
              <h2>Contact</h2>
              ${cv.personalInfo.email ? `<div class="contact-item">📧 ${cv.personalInfo.email}</div>` : ""}
              ${cv.personalInfo.phone ? `<div class="contact-item">📱 ${cv.personalInfo.phone}</div>` : ""}
              ${cv.personalInfo.address ? `<div class="contact-item">📍 ${cv.personalInfo.address}</div>` : ""}
              ${cv.personalInfo.linkedin ? `<div class="contact-item">💼 ${cv.personalInfo.linkedin}</div>` : ""}
              ${cv.personalInfo.website ? `<div class="contact-item">🌐 ${cv.personalInfo.website}</div>` : ""}
            </div>

            ${cv.skills.length > 0 ? `
              <div class="section">
                <h2>Compétences</h2>
                ${cv.skills.map(skill => `
                  <div style="margin-bottom: 3mm;">
                    <div style="font-size: 9pt;">${skill.name}</div>
                    ${skill.level ? `
                      <div class="skill-bar">
                        <div class="skill-bar-fill" style="width: ${
                          skill.level === "expert" || skill.level === "5" ? "100%" :
                          skill.level === "advanced" || skill.level === "4" ? "80%" :
                          skill.level === "intermediate" || skill.level === "3" ? "60%" :
                          skill.level === "beginner" || skill.level === "2" ? "40%" : "20%"
                        }"></div>
                      </div>
                    ` : ""}
                  </div>
                `).join("")}
              </div>
            ` : ""}

            ${cv.languages.length > 0 ? `
              <div class="section">
                <h2>Langues</h2>
                ${cv.languages.map(lang => `
                  <div style="margin-bottom: 2mm; font-size: 9pt;">
                    <strong>${lang.name}</strong>: ${lang.level}
                  </div>
                `).join("")}
              </div>
            ` : ""}
          </div>

          <!-- Main Content -->
          <div class="main">
            <h1>${cv.personalInfo.name || "Nom Prénom"}</h1>
            ${cv.title ? `<p style="font-size: 14pt; color: ${cv.primaryColor}; margin-bottom: 5mm;">${cv.title}</p>` : ""}

            ${cv.summary ? `
              <div class="section">
                <h2>Profil</h2>
                <p>${cv.summary}</p>
              </div>
            ` : ""}

            ${cv.experiences.length > 0 ? `
              <div class="section">
                <h2>Expériences Professionnelles</h2>
                ${cv.experiences.map(exp => `
                  <div class="item">
                    <div class="flex justify-between">
                      <h3>${exp.title}</h3>
                      <span class="text-muted">${formatDate(exp.startDate)} - ${exp.current ? "Présent" : formatDate(exp.endDate)}</span>
                    </div>
                    <div class="text-primary" style="font-size: 10pt; margin-bottom: 2mm;">${exp.company}${exp.location ? ` • ${exp.location}` : ""}</div>
                    ${exp.description ? `<p style="font-size: 10pt;">${exp.description}</p>` : ""}
                    ${exp.achievements && exp.achievements.length > 0 ? `
                      <ul style="font-size: 10pt;">
                        ${exp.achievements.map(a => `<li>${a}</li>`).join("")}
                      </ul>
                    ` : ""}
                  </div>
                `).join("")}
              </div>
            ` : ""}

            ${cv.education.length > 0 ? `
              <div class="section">
                <h2>Formation</h2>
                ${cv.education.map(edu => `
                  <div class="item">
                    <div class="flex justify-between">
                      <h3>${edu.degree}${edu.field ? ` en ${edu.field}` : ""}</h3>
                      <span class="text-muted">${formatDate(edu.graduationDate)}</span>
                    </div>
                    <div class="text-primary" style="font-size: 10pt;">${edu.institution}${edu.location ? ` • ${edu.location}` : ""}</div>
                    ${edu.description ? `<p style="font-size: 10pt;">${edu.description}</p>` : ""}
                  </div>
                `).join("")}
              </div>
            ` : ""}

            ${cv.certifications && cv.certifications.length > 0 ? `
              <div class="section">
                <h2>Certifications</h2>
                ${cv.certifications.map(cert => `
                  <div class="item" style="font-size: 10pt;">
                    <strong>${cert.name}</strong>
                    ${cert.issuer ? ` - ${cert.issuer}` : ""}
                    ${cert.date ? ` (${formatDate(cert.date)})` : ""}
                  </div>
                `).join("")}
              </div>
            ` : ""}
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Classic Template - Traditional single-column layout
 */
export function generateClassicTemplate(cv: CVPDFData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        ${getBaseStyles(cv)}

        .header {
          text-align: center;
          margin-bottom: 8mm;
          padding-bottom: 5mm;
          border-bottom: 2px solid ${cv.primaryColor};
        }

        .contact-line {
          font-size: 10pt;
          color: #666;
          margin-top: 3mm;
        }
        .contact-line span { margin: 0 3mm; }
      </style>
    </head>
    <body>
      <div class="page">
        <div class="header">
          <h1>${cv.personalInfo.name || "Nom Prénom"}</h1>
          ${cv.title ? `<p style="font-size: 14pt; color: ${cv.primaryColor};">${cv.title}</p>` : ""}
          <div class="contact-line">
            ${cv.personalInfo.email ? `<span>📧 ${cv.personalInfo.email}</span>` : ""}
            ${cv.personalInfo.phone ? `<span>📱 ${cv.personalInfo.phone}</span>` : ""}
            ${cv.personalInfo.address ? `<span>📍 ${cv.personalInfo.address}</span>` : ""}
          </div>
          <div class="contact-line">
            ${cv.personalInfo.linkedin ? `<span>💼 ${cv.personalInfo.linkedin}</span>` : ""}
            ${cv.personalInfo.website ? `<span>🌐 ${cv.personalInfo.website}</span>` : ""}
          </div>
        </div>

        ${cv.summary ? `
          <div class="section">
            <h2>Résumé</h2>
            <p>${cv.summary}</p>
          </div>
        ` : ""}

        ${cv.experiences.length > 0 ? `
          <div class="section">
            <h2>Expériences Professionnelles</h2>
            ${cv.experiences.map(exp => `
              <div class="item">
                <div class="flex justify-between">
                  <h3>${exp.title}</h3>
                  <span class="text-muted">${formatDate(exp.startDate)} - ${exp.current ? "Présent" : formatDate(exp.endDate)}</span>
                </div>
                <div class="text-primary" style="font-size: 10pt; margin-bottom: 2mm;">${exp.company}${exp.location ? `, ${exp.location}` : ""}</div>
                ${exp.description ? `<p style="font-size: 10pt;">${exp.description}</p>` : ""}
                ${exp.achievements && exp.achievements.length > 0 ? `
                  <ul style="font-size: 10pt;">
                    ${exp.achievements.map(a => `<li>${a}</li>`).join("")}
                  </ul>
                ` : ""}
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${cv.education.length > 0 ? `
          <div class="section">
            <h2>Formation</h2>
            ${cv.education.map(edu => `
              <div class="item">
                <div class="flex justify-between">
                  <h3>${edu.degree}${edu.field ? ` - ${edu.field}` : ""}</h3>
                  <span class="text-muted">${formatDate(edu.graduationDate)}</span>
                </div>
                <div class="text-primary" style="font-size: 10pt;">${edu.institution}</div>
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${cv.skills.length > 0 ? `
          <div class="section">
            <h2>Compétences</h2>
            <div>
              ${cv.skills.map(skill => `<span class="skill-tag">${skill.name}</span>`).join("")}
            </div>
          </div>
        ` : ""}

        ${cv.languages.length > 0 ? `
          <div class="section">
            <h2>Langues</h2>
            <div>
              ${cv.languages.map(lang => `<span class="skill-tag">${lang.name} (${lang.level})</span>`).join("")}
            </div>
          </div>
        ` : ""}

        ${cv.certifications && cv.certifications.length > 0 ? `
          <div class="section">
            <h2>Certifications</h2>
            ${cv.certifications.map(cert => `
              <div class="item" style="font-size: 10pt;">
                • <strong>${cert.name}</strong>${cert.issuer ? ` - ${cert.issuer}` : ""}${cert.date ? ` (${formatDate(cert.date)})` : ""}
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>
    </body>
    </html>
  `;
}

/**
 * Minimal Template - Clean and simple
 */
export function generateMinimalTemplate(cv: CVPDFData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        ${getBaseStyles(cv)}

        h1 { font-size: 28pt; font-weight: 300; margin-bottom: 2mm; }
        h2 { font-size: 11pt; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; border: none; margin-top: 6mm; }
        h3 { font-size: 11pt; font-weight: 500; }

        .header { margin-bottom: 10mm; }
        .contact { font-size: 9pt; color: #666; }
        .contact span { margin-right: 4mm; }

        .divider { height: 1px; background: #eee; margin: 4mm 0; }
      </style>
    </head>
    <body>
      <div class="page">
        <div class="header">
          <h1>${cv.personalInfo.name || "Nom Prénom"}</h1>
          <div class="contact">
            ${cv.personalInfo.email ? `<span>${cv.personalInfo.email}</span>` : ""}
            ${cv.personalInfo.phone ? `<span>${cv.personalInfo.phone}</span>` : ""}
            ${cv.personalInfo.address ? `<span>${cv.personalInfo.address}</span>` : ""}
            ${cv.personalInfo.linkedin ? `<span>${cv.personalInfo.linkedin}</span>` : ""}
          </div>
        </div>

        ${cv.summary ? `
          <p style="color: #444; margin-bottom: 6mm;">${cv.summary}</p>
        ` : ""}

        <div class="divider"></div>

        ${cv.experiences.length > 0 ? `
          <h2>Expérience</h2>
          ${cv.experiences.map(exp => `
            <div class="item" style="margin-top: 4mm;">
              <div class="flex justify-between items-center">
                <h3>${exp.title}</h3>
                <span style="font-size: 9pt; color: #888;">${formatDate(exp.startDate)} — ${exp.current ? "Présent" : formatDate(exp.endDate)}</span>
              </div>
              <div style="font-size: 10pt; color: #666;">${exp.company}</div>
              ${exp.description ? `<p style="font-size: 10pt; margin-top: 2mm;">${exp.description}</p>` : ""}
            </div>
          `).join("")}
        ` : ""}

        <div class="divider"></div>

        ${cv.education.length > 0 ? `
          <h2>Formation</h2>
          ${cv.education.map(edu => `
            <div class="item" style="margin-top: 3mm;">
              <div class="flex justify-between items-center">
                <h3>${edu.degree}</h3>
                <span style="font-size: 9pt; color: #888;">${formatDate(edu.graduationDate)}</span>
              </div>
              <div style="font-size: 10pt; color: #666;">${edu.institution}</div>
            </div>
          `).join("")}
        ` : ""}

        <div class="divider"></div>

        ${cv.skills.length > 0 ? `
          <h2>Compétences</h2>
          <p style="font-size: 10pt;">${cv.skills.map(s => s.name).join(" • ")}</p>
        ` : ""}

        ${cv.languages.length > 0 ? `
          <h2>Langues</h2>
          <p style="font-size: 10pt;">${cv.languages.map(l => `${l.name} (${l.level})`).join(" • ")}</p>
        ` : ""}
      </div>
    </body>
    </html>
  `;
}

/**
 * Get HTML template based on template ID
 */
export function getTemplateHTML(cv: CVPDFData): string {
  switch (cv.templateId) {
    case "modern":
      return generateModernTemplate(cv);
    case "classic":
      return generateClassicTemplate(cv);
    case "minimal":
      return generateMinimalTemplate(cv);
    default:
      return generateClassicTemplate(cv);
  }
}
