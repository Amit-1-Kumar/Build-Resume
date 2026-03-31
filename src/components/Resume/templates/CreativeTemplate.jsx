import ATSOptimizedBase from './ATSOptimizedBase';
import { getResumeFontStack } from '../../../theme/resumeFonts';
import { getSkillLines } from '../../../utils/formatSkills';

export default function CreativeTemplate({ data }) {
  const selectedFont = getResumeFontStack(data?.fontFamily);
  const skillLines = getSkillLines(data?.skills);

  const customStyles = {
    container: {
      padding: '0',
      fontFamily: selectedFont,
      textRendering: 'optimizeLegibility',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      display: 'flex',
      flexDirection: 'row',
      minHeight: '100vh'
    },
    header: {
      marginBottom: '0',
      borderBottom: 'none',
      paddingBottom: '0',
      backgroundColor: '#1e293b',
      color: '#ffffff',
      padding: '40px 30px',
      width: '280px',
      minHeight: '100vh',
      boxSizing: 'border-box'
    },
    section: {
      marginBottom: '30px',
      padding: '0 40px 40px 40px',
      width: 'calc(100% - 280px)',
      boxSizing: 'border-box'
    },
    sectionTitle: {
      fontSize: '14px',
      fontWeight: 700,
      textTransform: 'uppercase',
      marginBottom: '16px',
      letterSpacing: '0.1em',
      color: '#1e293b',
      borderBottom: '2px solid #3b82f6',
      paddingBottom: '6px',
      display: 'inline-block'
    },
    jobTitle: {
      fontWeight: 600,
      margin: '0 0 4px 0',
      fontSize: '15px',
      color: '#1e293b'
    },
    companyInfo: {
      color: '#64748b',
      fontSize: '13px',
      margin: '0 0 8px 0',
      fontWeight: 500
    },
    description: {
      margin: 0,
      lineHeight: 1.6,
      fontSize: '13px',
      color: '#475569'
    },
    skillsList: {
      margin: 0,
      lineHeight: 1.6,
      fontSize: '13px',
      color: '#475569'
    },
    contactInfo: {
      fontSize: '12px',
      color: '#cbd5e1',
      marginBottom: '30px',
      display: 'block'
    },
    sidebarSection: {
      marginBottom: '25px',
      color: '#ffffff'
    },
    sidebarTitle: {
      fontSize: '12px',
      fontWeight: 700,
      textTransform: 'uppercase',
      marginBottom: '12px',
      letterSpacing: '0.1em',
      color: '#94a3b8',
      borderBottom: '1px solid #334155',
      paddingBottom: '4px'
    },
    sidebarContent: {
      fontSize: '12px',
      lineHeight: 1.5,
      color: '#e2e8f0'
    }
  };

  const SidebarSection = ({ title, children }) => (
    <div style={customStyles.sidebarSection}>
      <h3 style={customStyles.sidebarTitle}>{title}</h3>
      <div style={customStyles.sidebarContent}>
        {children}
      </div>
    </div>
  );

  return (
    <div style={customStyles.container}>
      {/* Left Sidebar */}
      <aside style={customStyles.header}>
        <h1 style={{ 
          margin: '0 0 20px 0', 
          fontSize: '28px', 
          fontWeight: 700, 
          color: '#ffffff',
          lineHeight: 1.2
        }}>
          {data?.personal?.name || 'Your Name'}
        </h1>
        <div style={customStyles.contactInfo}>
          {data?.personal?.email && <div style={{ marginBottom: '8px' }}>📧 {data.personal.email}</div>}
          {data?.personal?.phone && <div style={{ marginBottom: '8px' }}>📱 {data.personal.phone}</div>}
          {data?.personal?.location && <div style={{ marginBottom: '8px' }}>📍 {data.personal.location}</div>}
          {data?.personal?.linkedin && <div style={{ marginBottom: '8px' }}>💼 {data.personal.linkedin}</div>}
        </div>
        {data?.personal?.summary && (
          <SidebarSection title="Summary">
            <p style={{ margin: 0, fontSize: '11px', lineHeight: 1.5 }}>
              {data.personal.summary}
            </p>
          </SidebarSection>
        )}

        {skillLines.length > 0 && (
          <SidebarSection title="Skills">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {skillLines.map((skill, idx) => (
                <p key={idx} style={{ margin: 0, fontSize: '11px', lineHeight: 1.6 }}>
                  {skill}
                </p>
              ))}
            </div>
          </SidebarSection>
        )}

        {data?.languages && data.languages.length > 0 && (
          <SidebarSection title="Languages">
            <p style={{ margin: 0, fontSize: '11px', lineHeight: 1.6 }}>
              {data.languages.map(lang => `${lang.name} (${lang.proficiency})`).join(' â€¢ ')}
            </p>
          </SidebarSection>
        )}
      </aside>

      {/* Main Content */}
      <main>
        {data?.experience && data.experience.length > 0 && (
          <section style={customStyles.section}>
            <h2 style={customStyles.sectionTitle}>Experience</h2>
            {data.experience.map((exp, idx) => (
              <article key={idx} style={{ marginBottom: '24px' }}>
                <h3 style={customStyles.jobTitle}>{exp.position}</h3>
                <p style={customStyles.companyInfo}>
                  {exp.company} â€¢ {exp.location && `${exp.location} â€¢ `}{exp.startDate} - {exp.endDate}
                </p>
                {exp.description && (
                  <p style={customStyles.description}>
                    {exp.description}
                  </p>
                )}
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul style={{ ...customStyles.description, paddingLeft: '20px', marginTop: '8px' }}>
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
          <section style={customStyles.section}>
            <h2 style={customStyles.sectionTitle}>Education</h2>
            {data.education.map((edu, idx) => (
              <article key={idx} style={{ marginBottom: '20px' }}>
                <h3 style={customStyles.jobTitle}>{edu.degree}</h3>
                <p style={customStyles.companyInfo}>
                  {edu.school} â€¢ {edu.location && `${edu.location} â€¢ `}{edu.graduationYear}
                </p>
                {edu.gpa && (
                  <p style={customStyles.description}>
                    GPA / Percentage: {edu.gpa}
                  </p>
                )}
              </article>
            ))}
          </section>
        )}

        {data?.certifications && data.certifications.length > 0 && (
          <section style={customStyles.section}>
            <h2 style={customStyles.sectionTitle}>Certifications</h2>
            {data.certifications.map((cert, idx) => (
              <article key={idx} style={{ marginBottom: '16px' }}>
                <h3 style={customStyles.jobTitle}>{cert.name}</h3>
                <p style={customStyles.companyInfo}>
                  {cert.issuer} â€¢ {cert.date}
                </p>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}



