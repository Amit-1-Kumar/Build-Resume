import { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { ResumeContext } from '../../context/ResumeContext';
import { downloadPDF } from '../../utils/exportPDF';
import Button from '../UI/Button';

export default function Sidebar() {
  const [isDownloading, setIsDownloading] = useState(false);
  const {
    resume,
    updateResume,
    validation,
    previewScale,
    activeSection,
    setActiveSection,
    saveResumeToCloud,
    saveToCloudLoading,
    saveToCloudError,
    saveToCloudSuccess,
  } = useContext(ResumeContext);

  const handleDownload = async () => {
    if (isDownloading) {
      return;
    }

    setIsDownloading(true);
    try {
      await downloadPDF(resume.personal.name || 'resume');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleSaveToCloud = async () => {
    try {
      await saveResumeToCloud();
    } catch {
      // Error state is handled in context/UI.
    }
  };

  const sections = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'achievements', label: 'Achievements' },
  ];

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      style={{
        width: '280px',
        background: `linear-gradient(180deg, rgba(15, 47, 47, 0.9) 0%, rgba(4, 47, 46, 0.9) 100%)`,
        backdropFilter: 'blur(10px)',
        borderRight: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '16px',
        overflowY: 'auto',
        height: '100%',
      }}
    >
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{
          background: 'linear-gradient(135deg, #5EEAD4 0%, #34D399 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
          marginBottom: '32px',
          fontSize: '1.5rem',
          fontWeight: 700,
        }}
      >
        Editor
      </motion.h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {sections.map((section, idx) => (
          <motion.button
            key={section.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => setActiveSection(section.id)}
            whileHover={{ x: 4 }}
            style={{
              background: activeSection === section.id ? 'linear-gradient(135deg, #5EEAD4 0%, #34D399 100%)' : 'transparent',
              color: activeSection === section.id ? '#1F2937' : '#D1D5DB',
              border: `1px solid ${activeSection === section.id ? 'transparent' : 'rgba(255, 255, 255, 0.1)'}`,
              borderRadius: '12px',
              padding: '12px 16px',
              cursor: 'pointer',
              fontWeight: 500,
              transition: 'all 300ms ease-in-out',
              textAlign: 'left',
              fontSize: '0.95rem',
            }}
          >
            {section.label}
          </motion.button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{
          marginTop: '32px',
          padding: '16px',
          background: 'rgba(94, 234, 212, 0.05)',
          border: '1px solid #5EEAD4',
          borderRadius: '12px',
        }}
      >
        <p style={{ fontSize: '0.875rem', color: '#5EEAD4', marginBottom: '8px' }}>
          Profile Completion
        </p>
        <div
          style={{
            width: '100%',
            height: '6px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '9999px',
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '65%' }}
            transition={{ delay: 0.7, duration: 1 }}
            style={{
              height: '100%',
              background: 'linear-gradient(135deg, #5EEAD4 0%, #34D399 100%)',
            }}
          />
        </div>
        <p style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '8px' }}>
          65% Complete
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        style={{
          marginTop: '16px',
          padding: '16px',
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '12px',
        }}
      >
        <p style={{ color: '#FFFFFF', fontSize: '0.9rem', fontWeight: 700, marginBottom: '8px' }}>
          ATS Review
        </p>
        <p style={{ color: '#5EEAD4', fontSize: '1.4rem', fontWeight: 700, marginBottom: '8px' }}>
          {validation.atsScore} / 100
        </p>
        <p style={{ color: '#6B7280', fontSize: '0.75rem', marginBottom: '12px' }}>
          {validation.atsScore >= 90
            ? 'Excellent'
            : validation.atsScore >= 75
              ? 'Good'
              : validation.atsScore >= 60
                ? 'Average'
                : 'Needs Improvement'}
        </p>

        <label
          style={{
            display: 'block',
            color: '#D1D5DB',
            fontSize: '0.8rem',
            fontWeight: 600,
            marginBottom: '8px',
          }}
        >
          Job Description
        </label>
        <textarea
          value={resume.jobDescription || ''}
          onChange={(e) => updateResume({ jobDescription: e.target.value })}
          placeholder="Paste the target job description for keyword matching..."
          style={{
            width: '100%',
            minHeight: '110px',
            resize: 'vertical',
            background: 'rgba(255, 255, 255, 0.06)',
            color: '#D1D5DB',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            padding: '12px',
            fontSize: '0.8rem',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            marginBottom: '12px',
          }}
        />

        <p style={{ color: previewScale < 0.84 ? '#fca5a5' : '#6B7280', fontSize: '0.75rem', marginBottom: '8px' }}>
          {previewScale < 0.84
            ? 'Resume is too long for a strict one-page A4 layout.'
            : 'Resume fits the one-page A4 layout.'}
        </p>

        {validation.errors.length > 0 && (
          <div style={{ marginBottom: '12px' }}>
            <p style={{ color: '#fca5a5', fontSize: '0.8rem', fontWeight: 700, marginBottom: '4px' }}>
              Errors
            </p>
            {validation.errors.slice(0, 5).map((error, index) => (
              <p key={index} style={{ color: '#fecaca', fontSize: '0.75rem', lineHeight: 1.5, marginBottom: '4px' }}>
                {error}
              </p>
            ))}
          </div>
        )}

        {validation.warnings.length > 0 && (
          <div>
            <p style={{ color: '#fde68a', fontSize: '0.8rem', fontWeight: 700, marginBottom: '4px' }}>
              Warnings
            </p>
            {validation.warnings.slice(0, 5).map((warning, index) => (
              <p key={index} style={{ color: '#fef3c7', fontSize: '0.75rem', lineHeight: 1.5, marginBottom: '4px' }}>
                {warning}
              </p>
            ))}
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        style={{ marginTop: '32px' }}
      >
        <motion.div
          whileHover={{ scale: saveToCloudLoading ? 1 : 1.03 }}
          whileTap={{ scale: saveToCloudLoading ? 1 : 0.97 }}
          style={{ marginBottom: '12px' }}
        >
          <Button
            variant="secondary"
            size="md"
            onClick={handleSaveToCloud}
            disabled={saveToCloudLoading}
            style={{
              width: '100%',
              fontSize: '0.95rem',
              fontWeight: 700,
            }}
          >
            {saveToCloudLoading ? 'Saving to Cloud...' : 'Save to Cloud'}
          </Button>
        </motion.div>

        {saveToCloudSuccess ? (
          <p style={{ color: '#99f6e4', fontSize: '0.75rem', marginBottom: '8px' }}>
            {saveToCloudSuccess}
          </p>
        ) : null}

        {saveToCloudError ? (
          <p style={{ color: '#fecaca', fontSize: '0.75rem', marginBottom: '8px' }}>
            {saveToCloudError}
          </p>
        ) : null}

        <motion.div
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: 'block',
            position: 'relative',
          }}
        >
          <motion.div
            animate={{
              boxShadow: [
                `0 10px 30px rgba(94, 234, 212, 0.25), 0 0 20px rgba(94, 234, 212, 0.15)`,
                `0 15px 40px rgba(94, 234, 212, 0.4), 0 0 40px rgba(94, 234, 212, 0.25)`,
                `0 10px 30px rgba(94, 234, 212, 0.25), 0 0 20px rgba(94, 234, 212, 0.15)`,
              ],
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              borderRadius: '16px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <motion.div
              className="premium-button-shine"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                pointerEvents: 'none',
              }}
            />
            <Button
              variant="primary"
              size="lg"
              onClick={handleDownload}
              disabled={isDownloading}
              style={{
                width: '100%',
                fontSize: '1.1rem',
                fontWeight: 700,
                letterSpacing: '0.5px',
              }}
            >
              {isDownloading ? 'Generating PDF...' : 'Download PDF'}
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
