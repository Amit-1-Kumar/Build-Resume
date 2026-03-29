import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ResumeContext } from '../context/ResumeContext';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import { RESUME_FONT_OPTIONS, getResumeFontStack } from '../theme/resumeFonts';

const SAMPLE_TEXT = 'The quick brown fox jumps over the lazy dog.';

export default function Fonts() {
  const { resume, setResumeFont } = useContext(ResumeContext);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #134E4A 0%, #0F766E 50%, #042F2E 100%)',
        padding: '32px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ maxWidth: '1200px', margin: '0 auto 28px', textAlign: 'center' }}
      >
        <h1 style={{ color: '#ffffff', margin: '0 0 10px 0', fontSize: '2.3rem' }}>Resume Fonts</h1>
        <p style={{ color: 'rgba(255, 255, 255, 0.88)', margin: 0 }}>
          Pick a font family and apply it instantly to your resume preview and exports.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.4 }}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '18px',
        }}
      >
        {RESUME_FONT_OPTIONS.map((font) => {
          const isSelected = resume.fontFamily === font.id;
          const stack = getResumeFontStack(font.id);

          return (
            <Card
              key={font.id}
              style={{
                padding: '18px',
                border: isSelected
                  ? '2px solid rgba(94, 234, 212, 0.95)'
                  : '1px solid rgba(255, 255, 255, 0.15)',
                background: isSelected ? 'rgba(94, 234, 212, 0.08)' : 'rgba(255, 255, 255, 0.05)',
              }}
            >
              <h3 style={{ color: '#ffffff', margin: '0 0 8px 0', fontSize: '1.1rem' }}>{font.label}</h3>
              <p
                style={{
                  color: 'rgba(255, 255, 255, 0.85)',
                  margin: '0 0 12px 0',
                  minHeight: '42px',
                  lineHeight: 1.5,
                  fontFamily: stack,
                  textRendering: 'optimizeLegibility',
                  WebkitFontSmoothing: 'antialiased',
                  MozOsxFontSmoothing: 'grayscale',
                }}
              >
                {SAMPLE_TEXT}
              </p>
              <Button
                size="sm"
                onClick={() => setResumeFont(font.id)}
                style={{ width: '100%', borderRadius: '10px' }}
              >
                {isSelected ? 'Applied' : `Apply ${font.label}`}
              </Button>
            </Card>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.16, duration: 0.4 }}
        style={{
          maxWidth: '720px',
          margin: '28px auto 0',
          textAlign: 'center',
          background: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '16px',
          padding: '18px',
        }}
      >
        <p style={{ color: '#ffffff', margin: '0 0 12px 0' }}>
          Active font: <strong>{RESUME_FONT_OPTIONS.find((font) => font.id === resume.fontFamily)?.label || 'Inter'}</strong>
        </p>
        <Link to="/builder" style={{ textDecoration: 'none' }}>
          <Button size="md">Go to Builder</Button>
        </Link>
      </motion.div>
    </div>
  );
}

