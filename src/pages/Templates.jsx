import { useContext, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ResumeContext } from '../context/ResumeContext';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import ModernTemplate from '../components/Resume/templates/ModernTemplate';
import MinimalTemplate from '../components/Resume/templates/MinimalTemplate';
import CreativeTemplate from '../components/Resume/templates/CreativeTemplate';
import ExecutiveTemplate from '../components/Resume/templates/ExecutiveTemplate';

const TEMPLATE_PREVIEW_DATA = {
  personal: {
    name: 'Alex Morgan',
    email: 'alex@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    summary:
      'Product-focused engineer with 6+ years of experience building scalable web apps and developer tooling.',
  },
  experience: [
    {
      position: 'Senior Frontend Engineer',
      company: 'Northstar Labs',
      location: 'Remote',
      startDate: '2022',
      endDate: 'Present',
      description: 'Led UI architecture for a multi-tenant SaaS product used by 60K+ users.',
    },
  ],
  education: [
    {
      degree: 'B.S. Computer Science',
      school: 'State University',
      graduationYear: '2019',
      location: 'California',
    },
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'System Design'],
  certifications: [
    {
      name: 'AWS Certified Developer',
      issuer: 'Amazon Web Services',
      date: '2024',
    },
  ],
  languages: [{ name: 'English', proficiency: 'Native' }],
};

const TEMPLATE_OPTIONS = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary style with accent highlights and structured sections.',
    features: ['ATS-friendly', 'Readable hierarchy', 'Balanced white space'],
    component: ModernTemplate,
    media: {
      source: 'Google Hosted Media',
      url: 'https://www.gstatic.com/webp/gallery/1.jpg',
    },
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and clean design focused on concise, scannable content.',
    features: ['No clutter', 'Classic readability', 'Great for most roles'],
    component: MinimalTemplate,
    media: {
      source: 'Unsplash Compatible CDN',
      url: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80',
    },
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Two-column visual layout for design, media, and marketing profiles.',
    features: ['Portfolio feel', 'Bold structure', 'Strong visual personality'],
    component: CreativeTemplate,
    media: {
      source: 'Unsplash Compatible CDN',
      url: 'https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=900&q=80',
    },
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Premium business layout tailored for leadership and senior roles.',
    features: ['Leadership-ready', 'Metrics blocks', 'Boardroom tone'],
    component: ExecutiveTemplate,
    media: {
      source: 'Pexels Compatible Media',
      url: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=900',
    },
  },
];

function MiniTemplatePreview({ TemplateComponent }) {
  return (
    <div
      style={{
        height: '210px',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '1px solid rgba(94, 234, 212, 0.25)',
        background: '#ffffff',
      }}
    >
      <div
        style={{
          transform: 'scale(0.28)',
          transformOrigin: 'top left',
          width: '357%',
          pointerEvents: 'none',
        }}
      >
        <TemplateComponent data={TEMPLATE_PREVIEW_DATA} />
      </div>
    </div>
  );
}

export default function Templates() {
  const { resume, setTemplate } = useContext(ResumeContext);
  const [brokenMedia, setBrokenMedia] = useState({});

  const selectedTemplate = useMemo(
    () => TEMPLATE_OPTIONS.find((template) => template.id === resume.template) || TEMPLATE_OPTIONS[0],
    [resume.template]
  );

  const handleMediaError = (templateId) => {
    setBrokenMedia((prev) => ({ ...prev, [templateId]: true }));
  };

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #134E4A 0%, #0F766E 50%, #042F2E 100%)',
        minHeight: '100vh',
        padding: '32px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          textAlign: 'center',
          margin: '0 auto 32px',
          maxWidth: '1040px',
        }}
      >
        <h1
          style={{
            fontSize: '2.4rem',
            fontWeight: 700,
            color: '#ffffff',
            margin: '0 0 12px 0',
          }}
        >
          Choose a Resume Template
        </h1>
        <p
          style={{
            fontSize: '1rem',
            color: 'rgba(255, 255, 255, 0.9)',
            margin: 0,
            lineHeight: 1.5,
          }}
        >
          All four template types are imported and ready. Previews include Google-hosted and other compatible media.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        style={{
          maxWidth: '1400px',
          margin: '0 auto 32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '20px',
        }}
      >
        {TEMPLATE_OPTIONS.map((template) => {
          const TemplateComponent = template.component;
          const isSelected = resume.template === template.id;

          return (
            <Card
              key={template.id}
              style={{
                padding: '20px',
                background: isSelected ? 'rgba(94, 234, 212, 0.08)' : 'rgba(255, 255, 255, 0.05)',
                border: isSelected
                  ? '2px solid rgba(94, 234, 212, 0.95)'
                  : '1px solid rgba(255, 255, 255, 0.16)',
                boxShadow: isSelected
                  ? '0 14px 32px rgba(94, 234, 212, 0.2)'
                  : '0 10px 24px rgba(0, 0, 0, 0.15)',
                color: '#e5f7f2',
              }}
            >
              <MiniTemplatePreview TemplateComponent={TemplateComponent} />

              <h3
                style={{
                  color: '#ffffff',
                  margin: '14px 0 8px 0',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                }}
              >
                {template.name}
              </h3>

              <p style={{ color: 'rgba(255, 255, 255, 0.88)', margin: '0 0 12px 0', minHeight: '48px' }}>
                {template.description}
              </p>

              <div style={{ marginBottom: '12px' }}>
                {template.features.map((feature) => (
                  <p
                    key={feature}
                    style={{
                      margin: '6px 0',
                      fontSize: '0.86rem',
                      color: 'rgba(178, 255, 237, 0.95)',
                    }}
                  >
                    - {feature}
                  </p>
                ))}
              </div>

              <div
                style={{
                  marginBottom: '14px',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              >
                {brokenMedia[template.id] ? (
                  <div
                    style={{
                      minHeight: '90px',
                      display: 'grid',
                      placeItems: 'center',
                      background: 'rgba(15, 47, 47, 0.4)',
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontSize: '0.82rem',
                    }}
                  >
                    Media preview unavailable
                  </div>
                ) : (
                  <img
                    src={template.media.url}
                    alt={`${template.name} reference media`}
                    onError={() => handleMediaError(template.id)}
                    style={{ width: '100%', height: '90px', objectFit: 'cover', display: 'block' }}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>

              <p
                style={{
                  margin: '0 0 14px 0',
                  color: 'rgba(255, 255, 255, 0.75)',
                  fontSize: '0.78rem',
                }}
              >
                Media source: {template.media.source}
              </p>

              <Button
                size="sm"
                onClick={() => setTemplate(template.id)}
                style={{
                  width: '100%',
                  borderRadius: '10px',
                  background: isSelected
                    ? 'linear-gradient(180deg, #d2f9f1 0%, #8bead9 100%)'
                    : 'linear-gradient(180deg, #f8fffe 0%, #d8f7f2 100%)',
                }}
              >
                {isSelected ? 'Selected' : `Use ${template.name}`}
              </Button>
            </Card>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        style={{
          maxWidth: '760px',
          margin: '0 auto',
          textAlign: 'center',
          padding: '20px 24px',
          borderRadius: '18px',
          background: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
        }}
      >
        <p
          style={{
            margin: '0 0 12px 0',
            color: '#ffffff',
            fontSize: '1rem',
          }}
        >
          Active template: <strong>{selectedTemplate.name}</strong>
        </p>
        <Link to="/builder" style={{ textDecoration: 'none' }}>
          <Button variant="primary" size="md">
            Continue to Builder
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
