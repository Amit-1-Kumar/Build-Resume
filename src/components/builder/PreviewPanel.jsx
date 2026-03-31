import { useContext, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ResumeContext } from '../../context/ResumeContext';
import { getResumeFontStack } from '../../theme/resumeFonts';

const PAGE_WIDTH = 794;
const PAGE_HEIGHT = 1123;
const PAGE_PADDING = 48;

const sectionHeadingStyle = {
  fontSize: '15px',
  fontWeight: 700,
  textTransform: 'uppercase',
  color: '#111827',
  margin: '0 0 10px 0',
  letterSpacing: '0.05em',
};

const sectionTextStyle = {
  margin: 0,
  fontSize: '11px',
  lineHeight: 1.45,
  color: '#4b5563',
};

export default function PreviewPanel() {
  const { resume, setPreviewScale } = useContext(ResumeContext);
  const frameRef = useRef(null);
  const contentRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [widthScale, setWidthScale] = useState(1);

  useLayoutEffect(() => {
    const updateScale = () => {
      if (!frameRef.current || !contentRef.current) return;

      const availableHeight = PAGE_HEIGHT - PAGE_PADDING * 2;
      const contentHeight = contentRef.current.scrollHeight;
      const nextScale = Math.min(1, availableHeight / Math.max(contentHeight, 1));
      const nextWidthScale = Math.min(1, frameRef.current.clientWidth / PAGE_WIDTH);
      const nextPreviewScale = Math.round(Math.min(nextScale, nextWidthScale) * 100) / 100;
      setScale(nextScale);
      setWidthScale(nextWidthScale);
      setPreviewScale(nextPreviewScale);
    };

    updateScale();

    const resizeObserver = new ResizeObserver(updateScale);
    if (contentRef.current) {
      resizeObserver.observe(contentRef.current);
    }

    window.addEventListener('resize', updateScale);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [resume, setPreviewScale]);

  const displayScale = Math.round(Math.min(scale, widthScale) * 100) / 100;
  const selectedFont = getResumeFontStack(resume.fontFamily);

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
          aspectRatio: `${PAGE_WIDTH} / ${PAGE_HEIGHT}`,
          background: '#ffffff',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: `${PAGE_WIDTH}px`,
            height: `${PAGE_HEIGHT}px`,
            transform: `scale(${displayScale}) translateZ(0)`,
            transformOrigin: 'top left',
            willChange: 'transform',
            backfaceVisibility: 'hidden',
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
            }}
          >
            <header
              style={{
                borderBottom: '1px solid #d1d5db',
                paddingBottom: '14px',
                marginBottom: '18px',
              }}
            >
              <h1
                style={{
                  margin: 0,
                  fontSize: '16px',
                  fontWeight: 700,
                  color: '#111827',
                  lineHeight: 1.2,
                }}
              >
                {resume.personal.name || 'Your Name'}
              </h1>
              <p
                style={{
                  margin: '8px 0 0 0',
                  fontSize: '11px',
                  lineHeight: 1.4,
                  color: '#4b5563',
                }}
              >
                {
                  /* Display contact links: email | phone | portfolio | github | linkedin */
                }
                {[
                  resume.personal.email ? resume.personal.email : null,
                  resume.personal.phone ? resume.personal.phone : null,
                ]
                  .filter(Boolean)
                  .map((item, idx) => (
                    <span key={`contact-${idx}`} style={{ marginRight: 6 }}>
                      {item}
                      {idx < 1 && (resume.personal.portfolio || resume.personal.github || resume.personal.linkedin) ? ' | ' : ''}
                    </span>
                  ))}
                {resume.personal.portfolio ? (
                  <a href={resume.personal.portfolio} target="_blank" rel="noreferrer" style={{ color: '#0B6B58' }}>
                    {resume.personal.portfolio}
                  </a>
                ) : null}
                {resume.personal.portfolio && (resume.personal.github || resume.personal.linkedin) ? ' | ' : ''}
                {resume.personal.github ? (
                  <a
                    href={resume.personal.github.startsWith('http') ? resume.personal.github : `https://github.com/${resume.personal.github}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#0B6B58' }}
                  >
                    {resume.personal.github.startsWith('http') ? resume.personal.github : `github.com/${resume.personal.github}`}
                  </a>
                ) : null}
                {resume.personal.github && resume.personal.linkedin ? ' | ' : ''}
                {resume.personal.linkedin ? (
                  <a
                    href={resume.personal.linkedin.startsWith('http') ? resume.personal.linkedin : `https://www.linkedin.com/in/${resume.personal.linkedin}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#0B6B58' }}
                  >
                    {resume.personal.linkedin.startsWith('http') ? resume.personal.linkedin : `linkedin.com/in/${resume.personal.linkedin}`}
                  </a>
                ) : null}
                </p>
            </header>

            {resume.personal.summary && (
              <section style={{ marginBottom: '16px' }}>
                <h3 style={sectionHeadingStyle}>Professional Summary</h3>
                <p style={sectionTextStyle}>{resume.personal.summary}</p>
              </section>
            )}

            {resume.skills.length > 0 && (
              <section style={{ marginBottom: '16px' }}>
                <h3 style={sectionHeadingStyle}>Skills</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {resume.skills.map((skill, idx) => (
                    <p key={idx} style={sectionTextStyle}>
                      {skill}
                    </p>
                  ))}
                </div>
              </section>
            )}

            {resume.experience.length > 0 && (
              <section style={{ marginBottom: '16px' }}>
                <h3 style={sectionHeadingStyle}>Experience</h3>
                {resume.experience.map((exp, idx) => (
                  <div key={idx} style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                      <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: '#111827' }}>
                        {exp.position}
                      </p>
                      <p style={{ ...sectionTextStyle, flexShrink: 0 }}>
                        {[exp.startDate, exp.endDate].filter(Boolean).join(' - ')}
                      </p>
                    </div>
                    {exp.company && (
                      <p style={{ margin: '4px 0 0 0', fontSize: '11px', fontWeight: 600, color: '#111827' }}>
                        {exp.company}
                      </p>
                    )}
                    {exp.description && (
                      <div style={{ marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        {exp.description
                          .split('\n')
                          .map((line) => line.trim())
                          .filter(Boolean)
                          .map((line, lineIdx) => (
                            <p key={lineIdx} style={sectionTextStyle}>
                              {line}
                            </p>
                          ))}
                      </div>
                    )}
                  </div>
                ))}
              </section>
            )}

            {resume.education.length > 0 && (
              <section style={{ marginBottom: '16px' }}>
                <h3 style={sectionHeadingStyle}>Education</h3>
                {resume.education.map((edu, idx) => (
                  <div key={idx} style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                      <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: '#111827' }}>
                        {edu.school}
                      </p>
                      <p style={sectionTextStyle}>{edu.graduationYear}</p>
                    </div>
                    {edu.degree && (
                      <p style={{ margin: '4px 0 0 0', fontSize: '11px', fontWeight: 600, color: '#111827' }}>
                        {edu.degree}
                      </p>
                    )}
                    {edu.field && <p style={{ ...sectionTextStyle, marginTop: '4px' }}>{edu.field}</p>}
                    {edu.gpa && (
                      <p style={{ ...sectionTextStyle, marginTop: '4px' }}>
                        GPA / Percentage: {edu.gpa}
                      </p>
                    )}
                  </div>
                ))}
              </section>
            )}

            {resume.projects.length > 0 && (
              <section style={{ marginBottom: '16px' }}>
                <h3 style={sectionHeadingStyle}>Projects</h3>
                {resume.projects.map((project, idx) => (
                  <div key={idx} style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                      <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: '#111827' }}>
                        {project.name}
                      </p>
                      {project.link && <p style={sectionTextStyle}>{project.link}</p>}
                    </div>
                    {project.technologies && (
                      <p style={{ margin: '4px 0 0 0', fontSize: '11px', fontWeight: 600, color: '#111827' }}>
                        {project.technologies}
                      </p>
                    )}
                    {project.description && <p style={{ ...sectionTextStyle, marginTop: '4px' }}>{project.description}</p>}
                  </div>
                ))}
              </section>
            )}

            {resume.certifications.length > 0 && (
              <section style={{ marginBottom: '16px' }}>
                <h3 style={sectionHeadingStyle}>Certifications</h3>
                {resume.certifications.map((certification, idx) => (
                  <div key={idx} style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                      <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: '#111827' }}>
                        {certification.name}
                      </p>
                      {certification.year && <p style={sectionTextStyle}>{certification.year}</p>}
                    </div>
                    {certification.issuer && <p style={{ ...sectionTextStyle, marginTop: '4px' }}>{certification.issuer}</p>}
                  </div>
                ))}
              </section>
            )}

            {resume.achievements.length > 0 && (
              <section>
                <h3 style={sectionHeadingStyle}>Achievements</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {resume.achievements.map((achievement, idx) => (
                    <p key={idx} style={sectionTextStyle}>
                      {achievement}
                    </p>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
