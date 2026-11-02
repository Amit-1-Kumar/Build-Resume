import { useContext, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ResumeContext } from '../../context/ResumeContext';
import { getResumeFontStack } from '../../theme/resumeFonts';
import { getTemplate } from '../Resume/templates';

const PAGE_WIDTH = 794;
const PAGE_HEIGHT = 1123;
const PAGE_PADDING = 56;

const sectionHeadingStyle = {
  fontSize: '13px',
  fontWeight: 700,
  textTransform: 'uppercase',
  color: '#111827',
  margin: '0 0 10px 0',
  letterSpacing: '0.08em',
  borderBottom: '1.5px solid #e5e7eb',
  paddingBottom: '4px',
};

const sectionTextStyle = {
  margin: 0,
  fontSize: '11.5px',
  lineHeight: 1.6,
  color: '#374151',
  wordSpacing: 'normal',
  letterSpacing: '0.01em',
};

export default function PreviewPanel() {
  const { resume, setPreviewScale } = useContext(ResumeContext);
  const frameRef = useRef(null);
  const contentRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [widthScale, setWidthScale] = useState(1);

  useLayoutEffect(() => {
    const updateScale = () => {
      if (!frameRef.current) return;

      const nextWidthScale = Math.min(1, frameRef.current.clientWidth / PAGE_WIDTH);
      const nextPreviewScale = Math.round(nextWidthScale * 100) / 100;

      setScale(1);
      setWidthScale(nextWidthScale);
      setPreviewScale(nextPreviewScale);
    };

    updateScale();

    const resizeObserver = new ResizeObserver(updateScale);
    resizeObserver.observe(frameRef.current);

    window.addEventListener('resize', updateScale);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [resume, setPreviewScale]);

  const displayScale = Math.round(widthScale * 100) / 100;
  const selectedFont = getResumeFontStack(resume.fontFamily);
  const TemplateComponent = getTemplate(resume.template);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      <div
        ref={frameRef}
        id="resume-preview"
        style={{
          width: '100%',
          maxWidth: `${PAGE_WIDTH}px`,
          background: '#ffffff',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
        }}
      >
        <div
          ref={contentRef}
          id="resume-preview-source"
          style={{
            width: `${PAGE_WIDTH}px`,
            minHeight: `${PAGE_HEIGHT}px`,
            boxSizing: 'border-box',
            padding: `${PAGE_PADDING}px`,
            fontFamily: selectedFont,
            color: '#111827',
            background: '#ffffff',
            textRendering: 'optimizeLegibility',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
            wordSpacing: 'normal',
            letterSpacing: 'normal',
            overflowWrap: 'break-word',
            zoom: displayScale,
          }}
        >
          <TemplateComponent data={resume} />
        </div>
      </div>
    </motion.div>
  );
}
