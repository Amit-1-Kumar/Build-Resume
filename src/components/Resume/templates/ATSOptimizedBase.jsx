
import { getResumeFontStack } from '../../../theme/resumeFonts';
import { getSkillLines } from '../../../utils/formatSkills';

// ATS-optimized base template with semantic structure
export default function ATSOptimizedBase({ data, children, customStyles = {} }) {
  const selectedFont = getResumeFontStack(data?.fontFamily);
  const skillLines = getSkillLines(data?.skills);

  const baseStyles = {
    container: {
      background: '#ffffff',
      color: '#1F2937',
      padding: '48px',
      minHeight: '100%',
      maxWidth: '8.5in',
      margin: '0 auto',
      boxSizing: 'border-box',
      textRendering: 'optimizeLegibility',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      wordSpacing: 'normal',
      letterSpacing: 'normal',
      wordBreak: 'normal',
      overflowWrap: 'normal',
      ...customStyles.container,
      fontFamily: selectedFont,
    },
    header: {
      marginBottom: '24px',
      borderBottom: '1px solid #e5e7eb',
      paddingBottom: '16px',
      ...customStyles.header
    },
    section: {
      marginBottom: '32px',
      ...customStyles.section
    },
    sectionTitle: {
      fontSize: '14px',
      fontWeight: 700,
      textTransform: 'uppercase',
      marginBottom: '12px',
      letterSpacing: '0.05em',
      color: '#1F2937',
      ...customStyles.sectionTitle
    },
    contactInfo: {
      fontSize: '12px',
      color: '#6B7280',
      marginBottom: '16px',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px',
      ...customStyles.contactInfo
    },
    jobEntry: {
      marginBottom: '16px',
      ...customStyles.jobEntry
    },
    jobTitle: {
      fontWeight: 600,
      margin: '0 0 4px 0',
      fontSize: '14px',
      ...customStyles.jobTitle
    },
    companyInfo: {
      color: '#6B7280',
      fontSize: '12px',
      margin: '0 0 8px 0',
      fontStyle: 'italic',
      ...customStyles.companyInfo
    },
    description: {
      margin: 0,
      lineHeight: 1.5,
      fontSize: '12px',
      ...customStyles.description
    },
    skillsList: {
      margin: 0,
      lineHeight: 1.6,
      fontSize: '12px',
      ...customStyles.skillsList
    }
  };

  return (
    <div style={baseStyles.container}>
      {/* Semantic HTML5 structure for ATS parsing */}
      <header style={baseStyles.header}>
        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: '#1F2937' }}>
          {data?.personal?.name || 'Your Name'}
        </h1>
        <div style={baseStyles.contactInfo}>
          {data?.personal?.email && <span>{data.personal.email}</span>}
          {data?.personal?.phone && (
            <>
              <span>•</span>
              <span>{data.personal.phone}</span>
            </>
          )}
          {data?.personal?.location && (
            <>
              <span>•</span>
              <span>{data.personal.location}</span>
            </>
          )}
          {data?.personal?.linkedin && (
            <>
              <span>•</span>
              <span>{data.personal.linkedin}</span>
            </>
          )}
        </div>
      </header>

      {data?.personal?.summary && (
        <section style={baseStyles.section}>
          <h2 style={baseStyles.sectionTitle}>Professional Summary</h2>
          <p style={baseStyles.description}>
            {data.personal.summary}
          </p>
        </section>
      )}

      {data?.experience && data.experience.length > 0 && (
        <section style={baseStyles.section}>
          <h2 style={baseStyles.sectionTitle}>Professional Experience</h2>
          {data.experience.map((exp, idx) => (
            <article key={idx} style={baseStyles.jobEntry}>
              <h3 style={baseStyles.jobTitle}>{exp.position}</h3>
              <p style={baseStyles.companyInfo}>
                {exp.company} â€¢ {exp.location && `${exp.location} â€¢ `}{exp.startDate} - {exp.endDate}
              </p>
              {exp.description && (
                <p style={baseStyles.description}>
                  {exp.description}
                </p>
              )}
              {exp.achievements && exp.achievements.length > 0 && (
                <ul style={{ ...baseStyles.description, paddingLeft: '20px', marginTop: '8px' }}>
                  {exp.achievements.map((achievement, achIdx) => (
                    <li key={achIdx} style={{ marginBottom: '4px' }}>
                      {achievement}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>
      )}

      {data?.education && data.education.length > 0 && (
        <section style={baseStyles.section}>
          <h2 style={baseStyles.sectionTitle}>Education</h2>
          {data.education.map((edu, idx) => (
            <article key={idx} style={baseStyles.jobEntry}>
              <h3 style={baseStyles.jobTitle}>{edu.degree}</h3>
              <p style={baseStyles.companyInfo}>
                {edu.school} â€¢ {edu.location && `${edu.location} â€¢ `}{edu.graduationYear}
              </p>
              {edu.gpa && (
                <p style={baseStyles.description}>
                  GPA / Percentage: {edu.gpa}
                </p>
              )}
            </article>
          ))}
        </section>
      )}

      {skillLines.length > 0 && (
        <section style={baseStyles.section}>
          <h2 style={baseStyles.sectionTitle}>Skills</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {skillLines.map((skill, idx) => (
              <p key={idx} style={baseStyles.skillsList}>
                {skill}
              </p>
            ))}
          </div>
        </section>
      )}

      {children}
    </div>
  );
}


