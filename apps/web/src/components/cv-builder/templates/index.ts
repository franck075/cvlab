// CV Templates - Export all templates

export { default as ModernTemplate } from "./ModernTemplate";
export { default as ClassicTemplate } from "./ClassicTemplate";
export { default as MinimalTemplate } from "./MinimalTemplate";
export { default as CreativeTemplate } from "./CreativeTemplate";
export { default as ATSProTemplate } from "./ATSProTemplate";
export { default as ExecutiveTemplate } from "./ExecutiveTemplate";

// Template component map for dynamic rendering
import { ComponentType } from "react";
import { CVTemplateProps } from "../types";
import ModernTemplate from "./ModernTemplate";
import ClassicTemplate from "./ClassicTemplate";
import MinimalTemplate from "./MinimalTemplate";
import CreativeTemplate from "./CreativeTemplate";
import ATSProTemplate from "./ATSProTemplate";
import ExecutiveTemplate from "./ExecutiveTemplate";

export const TEMPLATE_COMPONENTS: Record<string, ComponentType<CVTemplateProps>> = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  "ats-pro": ATSProTemplate,
  executive: ExecutiveTemplate,
};

// Get template component by slug
export function getTemplateComponent(slug: string): ComponentType<CVTemplateProps> | null {
  return TEMPLATE_COMPONENTS[slug] || null;
}
