import ModernTemplate from './ModernTemplate';
import MinimalTemplate from './MinimalTemplate';
import ProfessionalTemplate from './ProfessionalTemplate';
import CreativeTemplate from './CreativeTemplate';
import ExecutiveTemplate from './ExecutiveTemplate';

export const templateRegistry = {
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  professional: ProfessionalTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
};

export function getTemplate(templateName) {
  return templateRegistry[templateName] || ModernTemplate;
}

export const templateInfo = {
  modern: {
    name: 'Modern',
    description: 'Clean, contemporary design with green accents and left borders',
    category: 'contemporary',
    bestFor: ['tech', 'creative', 'startup']
  },
  minimal: {
    name: 'Minimal',
    description: 'Simple, clean layout focusing on content',
    category: 'classic',
    bestFor: ['academic', 'research', 'conservative']
  },
  professional: {
    name: 'Professional',
    description: 'Traditional serif typography with formal structure',
    category: 'classic',
    bestFor: ['finance', 'law', 'corporate', 'consulting']
  },
  creative: {
    name: 'Creative',
    description: 'Two-column layout with sidebar for creative professionals',
    category: 'creative',
    bestFor: ['design', 'marketing', 'arts', 'media']
  },
  executive: {
    name: 'Executive',
    description: 'Premium layout with metrics dashboard for senior leaders',
    category: 'executive',
    bestFor: ['c-level', 'executive', 'board', 'leadership']
  }
};
