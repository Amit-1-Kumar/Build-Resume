// Main export file for Resume components
export { default as ResumePreview } from './ResumePreview';
export { default as TemplateBuilder, withTemplateBuilder, validateTemplateData, getTemplateRecommendations } from './TemplateBuilder';
export { getTemplate, templateRegistry, templateInfo } from './templates';

// Re-export templates for direct access
export { default as ATSOptimizedBase } from './templates/ATSOptimizedBase';
export { default as ModernTemplate } from './templates/ModernTemplate';
export { default as MinimalTemplate } from './templates/MinimalTemplate';
export { default as ProfessionalTemplate } from './templates/ProfessionalTemplate';
export { default as CreativeTemplate } from './templates/CreativeTemplate';
export { default as ExecutiveTemplate } from './templates/ExecutiveTemplate';

// Export utilities
export { resumeExporter } from '../../utils/resumeExport';
