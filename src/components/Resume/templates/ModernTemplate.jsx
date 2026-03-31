import ATSOptimizedBase from './ATSOptimizedBase';
import { getSkillLines } from '../../../utils/formatSkills';

export default function ModernTemplate({ data }) {
  const customStyles = {
    container: {
      padding: '40px 35px',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      backgroundColor: '#ffffff',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    header: {
      marginBottom: '35px',
      borderBottom: '2px solid #10b981',
      paddingBottom: '20px',
      background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
      margin: '-40px -35px 35px -35px',
      padding: '40px 35px 20px 35px'
    },
    section: {
      marginBottom: '30px'
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: 700,
      textTransform: 'uppercase',
      marginBottom: '18px',
      letterSpacing: '0.08em',
      color: '#047857',
      position: 'relative',
      paddingLeft: '20px'
    },
    jobTitle: {
      fontWeight: 600,
      margin: '0 0 6px 0',
      fontSize: '15px',
      color: '#1f2937'
    },
    companyInfo: {
      color: '#6b7280',
      fontSize: '13px',
      margin: '0 0 10px 0',
      fontWeight: 500
    },
    description: {
      margin: 0,
      lineHeight: 1.6,
      fontSize: '13px',
      color: '#374151'
    },
    skillsList: {
      margin: 0,
      lineHeight: 1.7,
      fontSize: '13px',
      color: '#374151'
    },
    contactInfo: {
      fontSize: '13px',
      color: '#374151',
      marginBottom: '20px',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '15px'
    },
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '15px'
    },
    skillCategory: {
      marginBottom: '15px'
    },
    skillCategoryTitle: {
      fontSize: '12px',
      fontWeight: 600,
      textTransform: 'uppercase',
      color: '#047857',
      marginBottom: '8px',
      letterSpacing: '0.05em'
    }
  };

  const SectionTitle = ({ children }) => (
    <h2 style={{
      ...customStyles.sectionTitle,
      position: 'relative',
      paddingLeft: '20px'
    }}>
      <span style={{
        position: 'absolute',
        left: '0',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '4px',
        height: '20px',
        backgroundColor: '#10b981'
      }} />
      {children}
    </h2>
  );

  const SkillsGrid = ({ skills }) => {
    if (!skills || skills.length === 0) return null;
    
    // Group skills by category if available, otherwise display as simple list
    const hasCategories = skills.some(skill => typeof skill === 'object' && skill.category);
    
    if (hasCategories) {
      return (
        <div style={customStyles.skillsGrid}>
          {skills.map((skillGroup, idx) => (
            <div key={idx} style={customStyles.skillCategory}>
              <div style={customStyles.skillCategoryTitle}>
                {skillGroup.category}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {getSkillLines(skillGroup.items).map((skill, skillIdx) => (
                  <p key={skillIdx} style={customStyles.skillsList}>
                    {skill}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }

    const skillLines = getSkillLines(skills);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {skillLines.map((skill, idx) => (
          <p key={idx} style={customStyles.skillsList}>
            {skill}
          </p>
        ))}
      </div>
    );
  };

  return (
    <ATSOptimizedBase data={data} customStyles={customStyles}>
      <SectionTitle>Professional Experience</SectionTitle>
      {data?.experience && data.experience.length > 0 && (
        <section style={customStyles.section}>
          {data.experience.map((exp, idx) => (
            <article key={idx} style={{ marginBottom: '25px', paddingLeft: '20px', borderLeft: '2px solid #e5e7eb' }}>
              <h3 style={customStyles.jobTitle}>{exp.position}</h3>
              <p style={customStyles.companyInfo}>
                {exp.company} • {exp.location && `${exp.location} • `}{exp.startDate} - {exp.endDate}
              </p>
              {exp.description && (
                <p style={customStyles.description}>
                  {exp.description}
                </p>
              )}
              {exp.achievements && exp.achievements.length > 0 && (
                <ul style={{ ...customStyles.description, paddingLeft: '20px', marginTop: '10px' }}>
                  {exp.achievements.map((achievement, achIdx) => (
                    <li key={achIdx} style={{ marginBottom: '6px' }}>
                      {achievement}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>
      )}

      <SectionTitle>Education</SectionTitle>
      {data?.education && data.education.length > 0 && (
        <section style={customStyles.section}>
          {data.education.map((edu, idx) => (
            <article key={idx} style={{ marginBottom: '20px', paddingLeft: '20px', borderLeft: '2px solid #e5e7eb' }}>
              <h3 style={customStyles.jobTitle}>{edu.degree}</h3>
              <p style={customStyles.companyInfo}>
                {edu.school} • {edu.location && `${edu.location} • `}{edu.graduationYear}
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

      <SectionTitle>Skills & Expertise</SectionTitle>
      {data?.skills && data.skills.length > 0 && (
        <section style={customStyles.section}>
          <SkillsGrid skills={data.skills} />
        </section>
      )}

      {data?.certifications && data.certifications.length > 0 && (
        <>
          <SectionTitle>Certifications</SectionTitle>
          <section style={customStyles.section}>
            {data.certifications.map((cert, idx) => (
              <article key={idx} style={{ marginBottom: '16px', paddingLeft: '20px', borderLeft: '2px solid #e5e7eb' }}>
                <h3 style={customStyles.jobTitle}>{cert.name}</h3>
                <p style={customStyles.companyInfo}>
                  {cert.issuer} • {cert.date}
                </p>
              </article>
            ))}
          </section>
        </>
      )}

      {data?.languages && data.languages.length > 0 && (
        <>
          <SectionTitle>Languages</SectionTitle>
          <section style={customStyles.section}>
            <p style={customStyles.skillsList}>
              {data.languages.map(lang => `${lang.name} (${lang.proficiency})`).join(' • ')}
            </p>
          </section>
        </>
      )}
    </ATSOptimizedBase>
  );
}
