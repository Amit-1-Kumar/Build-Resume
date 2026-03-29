import ATSOptimizedBase from './ATSOptimizedBase';

export default function ProfessionalTemplate({ data }) {
  const customStyles = {
    container: {
      padding: '60px 50px',
      fontFamily: "'Georgia', 'Times New Roman', serif",
    },
    header: {
      borderBottom: '2px solid #1f2937',
      paddingBottom: '20px',
      textAlign: 'center'
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: 700,
      textTransform: 'uppercase',
      marginBottom: '16px',
      letterSpacing: '0.1em',
      color: '#1f2937',
      borderBottom: '1px solid #e5e7eb',
      paddingBottom: '8px'
    },
    jobTitle: {
      fontWeight: 700,
      margin: '0 0 4px 0',
      fontSize: '15px',
      color: '#1f2937'
    },
    companyInfo: {
      color: '#4b5563',
      fontSize: '13px',
      margin: '0 0 10px 0',
      fontWeight: 600
    },
    description: {
      margin: 0,
      lineHeight: 1.6,
      fontSize: '13px',
      color: '#374151'
    },
    skillsList: {
      margin: 0,
      lineHeight: 1.8,
      fontSize: '13px',
      color: '#374151'
    },
    contactInfo: {
      fontSize: '13px',
      color: '#4b5563',
      marginBottom: '20px',
      display: 'flex',
      justifyContent: 'center',
      flexWrap: 'wrap',
      gap: '16px'
    }
  };

  return (
    <ATSOptimizedBase data={data} customStyles={customStyles}>
      {data?.certifications && data.certifications.length > 0 && (
        <section style={customStyles.section}>
          <h2 style={customStyles.sectionTitle}>Certifications</h2>
          {data.certifications.map((cert, idx) => (
            <article key={idx} style={{ marginBottom: '12px' }}>
              <h3 style={customStyles.jobTitle}>{cert.name}</h3>
              <p style={customStyles.companyInfo}>
                {cert.issuer} • {cert.date}
              </p>
            </article>
          ))}
        </section>
      )}

      {data?.languages && data.languages.length > 0 && (
        <section style={customStyles.section}>
          <h2 style={customStyles.sectionTitle}>Languages</h2>
          <p style={customStyles.skillsList}>
            {data.languages.map(lang => `${lang.name} (${lang.proficiency})`).join(' • ')}
          </p>
        </section>
      )}
    </ATSOptimizedBase>
  );
}
