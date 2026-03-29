import React from 'react';
import { getTemplate, templateInfo } from './templates';

export default function TemplateBuilder({ 
  data, 
  templateName = 'modern', 
  onTemplateChange,
  showControls = true 
}) {
  const Template = getTemplate(templateName);

  if (!Template) {
    return (
      <div style={{
        padding: '40px',
        textAlign: 'center',
        color: '#ef4444',
        fontSize: '16px'
      }}>
        Template not found: {templateName}
      </div>
    );
  }

  return (
    <div style={{ width: '100%' }}>
      {showControls && (
        <div style={{
          marginBottom: '20px',
          padding: '16px',
          backgroundColor: '#f8fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px'
          }}>
            <h3 style={{
              margin: 0,
              fontSize: '16px',
              fontWeight: 600,
              color: '#1f2937'
            }}>
              Template: {templateInfo[templateName]?.name || templateName}
            </h3>
            
            <div style={{
              fontSize: '12px',
              color: '#64748b'
            }}>
              {templateInfo[templateName]?.description}
            </div>
          </div>
          
          {onTemplateChange && (
            <div style={{
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap'
            }}>
              {Object.entries(templateInfo).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => onTemplateChange(key)}
                  style={{
                    padding: '8px 12px',
                    border: `1px solid ${templateName === key ? '#3b82f6' : '#e2e8f0'}`,
                    borderRadius: '6px',
                    backgroundColor: templateName === key ? '#3b82f6' : '#ffffff',
                    color: templateName === key ? '#ffffff' : '#374151',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 500,
                    transition: 'all 0.2s ease'
                  }}
                >
                  {info.name}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
      }}>
        <Template data={data} />
      </div>
    </div>
  );
}

// HOC for wrapping templates with theme provider
export function withTemplateBuilder(Component) {
  return function WrappedComponent(props) {
    return (
      <TemplateBuilder {...props}>
        <Component {...props} />
      </TemplateBuilder>
    );
  };
}

// Utility function to validate template data structure
export function validateTemplateData(data) {
  const errors = [];
  
  if (!data || typeof data !== 'object') {
    errors.push('Template data must be an object');
    return { isValid: false, errors };
  }

  // Validate personal information
  if (!data.personal || typeof data.personal !== 'object') {
    errors.push('Personal information is required');
  } else {
    if (!data.personal.name || typeof data.personal.name !== 'string') {
      errors.push('Personal name is required');
    }
    if (data.personal.email && !isValidEmail(data.personal.email)) {
      errors.push('Invalid email format');
    }
  }

  // Validate experience
  if (data.experience && Array.isArray(data.experience)) {
    data.experience.forEach((exp, index) => {
      if (!exp.position || typeof exp.position !== 'string') {
        errors.push(`Experience ${index + 1}: Position is required`);
      }
      if (!exp.company || typeof exp.company !== 'string') {
        errors.push(`Experience ${index + 1}: Company is required`);
      }
    });
  }

  // Validate education
  if (data.education && Array.isArray(data.education)) {
    data.education.forEach((edu, index) => {
      if (!edu.degree || typeof edu.degree !== 'string') {
        errors.push(`Education ${index + 1}: Degree is required`);
      }
      if (!edu.school || typeof edu.school !== 'string') {
        errors.push(`Education ${index + 1}: School is required`);
      }
    });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// Helper function to validate email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Utility function to get template recommendations based on data
export function getTemplateRecommendations(data) {
  const recommendations = [];
  
  if (!data) return recommendations;

  // Analyze experience level
  const experienceCount = data.experience?.length || 0;
  const hasLeadership = data.leadership?.length > 0;
  const hasBoardPositions = data.boardPositions?.length > 0;
  
  if (hasLeadership || hasBoardPositions || experienceCount > 5) {
    recommendations.push({
      template: 'executive',
      reason: 'Suitable for senior-level professionals with extensive experience'
    });
  }

  // Analyze industry
  const currentCompany = data.experience?.[0]?.company?.toLowerCase() || '';
  const position = data.experience?.[0]?.position?.toLowerCase() || '';
  
  if (currentCompany.includes('tech') || position.includes('developer') || position.includes('engineer')) {
    recommendations.push({
      template: 'modern',
      reason: 'Modern design works well for tech industry roles'
    });
  }

  if (position.includes('designer') || position.includes('creative') || position.includes('artist')) {
    recommendations.push({
      template: 'creative',
      reason: 'Creative layout showcases design skills effectively'
    });
  }

  if (position.includes('lawyer') || position.includes('attorney') || position.includes('consultant')) {
    recommendations.push({
      template: 'professional',
      reason: 'Professional format ideal for conservative industries'
    });
  }

  // Default recommendation
  if (recommendations.length === 0) {
    recommendations.push({
      template: 'modern',
      reason: 'Versatile template suitable for most professions'
    });
  }

  return recommendations;
}
