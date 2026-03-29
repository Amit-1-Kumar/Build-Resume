import ATSOptimizedBase from './ATSOptimizedBase';

export default function ExecutiveTemplate({ data }) {
  const customStyles = {
    container: {
      padding: '50px 60px',
      fontFamily: "'Helvetica Neue', 'Arial', sans-serif",
      backgroundColor: '#f8fafc',
      border: '1px solid #e2e8f0'
    },
    header: {
      marginBottom: '30px',
      borderBottom: '3px solid #1e293b',
      paddingBottom: '25px',
      backgroundColor: '#1e293b',
      color: '#ffffff',
      margin: '-50px -60px 30px -60px',
      padding: '40px 60px 25px 60px'
    },
    section: {
      marginBottom: '35px',
      padding: '20px',
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '4px'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 700,
      textTransform: 'uppercase',
      marginBottom: '20px',
      letterSpacing: '0.15em',
      color: '#1e293b',
      borderBottom: '2px solid #3b82f6',
      paddingBottom: '10px'
    },
    jobTitle: {
      fontWeight: 700,
      margin: '0 0 6px 0',
      fontSize: '16px',
      color: '#1e293b'
    },
    companyInfo: {
      color: '#475569',
      fontSize: '14px',
      margin: '0 0 12px 0',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    description: {
      margin: 0,
      lineHeight: 1.7,
      fontSize: '14px',
      color: '#334155'
    },
    skillsList: {
      margin: 0,
      lineHeight: 1.8,
      fontSize: '14px',
      color: '#334155'
    },
    contactInfo: {
      fontSize: '14px',
      color: '#cbd5e1',
      marginBottom: '25px',
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '20px'
    },
    metricsSection: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '30px',
      gap: '20px'
    },
    metricBox: {
      flex: 1,
      textAlign: 'center',
      padding: '15px',
      backgroundColor: '#f1f5f9',
      borderRadius: '4px',
      border: '1px solid #e2e8f0'
    },
    metricValue: {
      fontSize: '24px',
      fontWeight: 700,
      color: '#1e293b',
      marginBottom: '5px'
    },
    metricLabel: {
      fontSize: '12px',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: '#64748b'
    }
  };

  const MetricsSection = () => {
    const totalExperience = data?.experience?.length || 0;
    const totalEducation = data?.education?.length || 0;
    const totalSkills = data?.skills?.length || 0;
    const totalCertifications = data?.certifications?.length || 0;

    return (
      <div style={customStyles.metricsSection}>
        <div style={customStyles.metricBox}>
          <div style={customStyles.metricValue}>{totalExperience}+</div>
          <div style={customStyles.metricLabel}>Years Experience</div>
        </div>
        <div style={customStyles.metricBox}>
          <div style={customStyles.metricValue}>{totalEducation}</div>
          <div style={customStyles.metricLabel}>Degrees</div>
        </div>
        <div style={customStyles.metricBox}>
          <div style={customStyles.metricValue}>{totalSkills}</div>
          <div style={customStyles.metricLabel}>Core Skills</div>
        </div>
        <div style={customStyles.metricBox}>
          <div style={customStyles.metricValue}>{totalCertifications}</div>
          <div style={customStyles.metricLabel}>Certifications</div>
        </div>
      </div>
    );
  };

  return (
    <ATSOptimizedBase data={data} customStyles={customStyles}>
      <MetricsSection />

      {data?.leadership && data.leadership.length > 0 && (
        <section style={customStyles.section}>
          <h2 style={customStyles.sectionTitle}>Executive Leadership</h2>
          {data.leadership.map((leadership, idx) => (
            <article key={idx} style={{ marginBottom: '20px' }}>
              <h3 style={customStyles.jobTitle}>{leadership.role}</h3>
              <p style={customStyles.companyInfo}>
                {leadership.organization} • {leadership.period}
              </p>
              {leadership.description && (
                <p style={customStyles.description}>
                  {leadership.description}
                </p>
              )}
              {leadership.achievements && leadership.achievements.length > 0 && (
                <ul style={{ ...customStyles.description, paddingLeft: '20px', marginTop: '10px' }}>
                  {leadership.achievements.map((achievement, achIdx) => (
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

      {data?.boardPositions && data.boardPositions.length > 0 && (
        <section style={customStyles.section}>
          <h2 style={customStyles.sectionTitle}>Board Positions</h2>
          {data.boardPositions.map((board, idx) => (
            <article key={idx} style={{ marginBottom: '16px' }}>
              <h3 style={customStyles.jobTitle}>{board.position}</h3>
              <p style={customStyles.companyInfo}>
                {board.organization} • {board.period}
              </p>
            </article>
          ))}
        </section>
      )}

      {data?.publications && data.publications.length > 0 && (
        <section style={customStyles.section}>
          <h2 style={customStyles.sectionTitle}>Publications & Speaking</h2>
          {data.publications.map((pub, idx) => (
            <article key={idx} style={{ marginBottom: '16px' }}>
              <h3 style={customStyles.jobTitle}>{pub.title}</h3>
              <p style={customStyles.companyInfo}>
                {pub.publisher} • {pub.date}
              </p>
            </article>
          ))}
        </section>
      )}

      {data?.awards && data.awards.length > 0 && (
        <section style={customStyles.section}>
          <h2 style={customStyles.sectionTitle}>Awards & Recognition</h2>
          {data.awards.map((award, idx) => (
            <article key={idx} style={{ marginBottom: '16px' }}>
              <h3 style={customStyles.jobTitle}>{award.name}</h3>
              <p style={customStyles.companyInfo}>
                {award.organization} • {award.year}
              </p>
            </article>
          ))}
        </section>
      )}
    </ATSOptimizedBase>
  );
}
