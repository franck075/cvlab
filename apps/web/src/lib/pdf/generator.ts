// PDF Generation Service
// Uses HTML templates for client-side printing
// Puppeteer-based PDF generation can be enabled when puppeteer is installed

import { CVPDFData, PDFGenerationResult } from "./types";
import { getTemplateHTML } from "./templates";

/**
 * Generate PDF using a fallback method (client-side print)
 * This returns HTML that can be used for window.print()
 */
export function generatePrintableHTML(cv: CVPDFData): string {
  const html = getTemplateHTML(cv);

  // Add print-specific styles
  return html.replace(
    "</style>",
    `
      @media print {
        body { margin: 0; padding: 0; }
        .page { margin: 0; padding: 15mm; }
        @page { margin: 0; size: A4; }
      }
    </style>
    `
  );
}

/**
 * Generate PDF - currently returns HTML for client-side printing
 * Can be extended to use Puppeteer when available
 */
export async function generatePDF(
  cv: CVPDFData
): Promise<PDFGenerationResult> {
  try {
    // Generate filename
    const sanitizedName = (cv.personalInfo.name || "CV")
      .replace(/[^a-zA-Z0-9\s-]/g, "")
      .replace(/\s+/g, "_");
    const filename = `${sanitizedName}_CV.pdf`;

    // Return HTML for client-side printing
    // In production, you can integrate with a PDF service like:
    // - Puppeteer (requires server with Chrome)
    // - html-pdf-node
    // - External API (e.g., PDFShift, DocRaptor)

    return {
      success: true,
      filename,
      // No data buffer - client will use HTML print
    };
  } catch (error) {
    console.error("PDF generation error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "PDF generation failed",
    };
  }
}

/**
 * Convert CV from database format to PDF format
 */
export function convertBuiltCVToPDFData(builtCV: {
  id: string;
  title: string;
  templateId: string;
  personalInfo: unknown;
  summary?: string | null;
  experiences: unknown;
  education: unknown;
  skills: unknown;
  languages: unknown;
  certifications: unknown;
  projects?: unknown;
  customSections?: unknown;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  fontSize: number;
  lineSpacing: number;
}): CVPDFData {
  return {
    id: builtCV.id,
    title: builtCV.title,
    templateId: builtCV.templateId,
    personalInfo: (builtCV.personalInfo as CVPDFData["personalInfo"]) || {},
    summary: builtCV.summary || undefined,
    experiences: (builtCV.experiences as CVPDFData["experiences"]) || [],
    education: (builtCV.education as CVPDFData["education"]) || [],
    skills: (builtCV.skills as CVPDFData["skills"]) || [],
    languages: (builtCV.languages as CVPDFData["languages"]) || [],
    certifications: (builtCV.certifications as CVPDFData["certifications"]) || [],
    projects: (builtCV.projects as CVPDFData["projects"]) || [],
    customSections: (builtCV.customSections as CVPDFData["customSections"]) || [],
    primaryColor: builtCV.primaryColor,
    secondaryColor: builtCV.secondaryColor,
    fontFamily: builtCV.fontFamily,
    fontSize: builtCV.fontSize,
    lineSpacing: builtCV.lineSpacing,
  };
}
