import { useContext, useState } from 'react';
import '../styles/Preview.css';
import { motion } from 'framer-motion';
import { ResumeContext } from '../context/ResumeContext';
import { downloadPDF } from '../utils/exportPDF';
import { Link } from 'react-router-dom';
import { getTemplate } from '../components/Resume/templates';
import Button from '../components/UI/Button';

export default function Preview() {
  const { resume } = useContext(ResumeContext);
  const [isDownloading, setIsDownloading] = useState(false);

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

  const TemplateComponent = getTemplate(resume.template);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #134E4A 0%, #0F766E 50%, #042F2E 100%)',
        padding: '32px',
      }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          marginBottom: '32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <h1 style={{ color: '#FFFFFF', margin: 0, fontSize: '2rem' }}>
          Resume Preview
        </h1>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="primary" size="lg" onClick={handleDownload} disabled={isDownloading}>
              {isDownloading ? 'Generating PDF...' : 'Download PDF'}
            </Button>
          </motion.div>
          <Link to="/builder" style={{ textDecoration: 'none' }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="secondary" size="lg">
                ← Back to Editor
              </Button>
            </motion.div>
          </Link>
        </div>
      </motion.div>

      {/* Resume Preview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        id="resume-preview"
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          boxShadow: '0 20px 40px rgba(94, 234, 212, 0.3)',
          borderRadius: '16px',
          overflow: 'hidden',
        }}
      >
        <div id="resume-preview-source" style={{ background: '#ffffff' }}>
          <TemplateComponent data={resume} />
        </div>
      </motion.div>

      {/* Footer Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          maxWidth: '1000px',
          margin: '32px auto 0',
          textAlign: 'center',
          color: '#FFFFFF',
        }}
      >
        <p style={{ marginTop: '16px' }}>
          💡 Tip: Use Ctrl+P (Cmd+P on Mac) to print as PDF with custom styling
        </p>
      </motion.div>
    </div>
  );
}
