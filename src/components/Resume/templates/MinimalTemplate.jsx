
import { getResumeFontStack } from '../../../theme/resumeFonts';
import { getSkillLines } from '../../../utils/formatSkills';

export default function MinimalTemplate({ data }) {
  const selectedFont = getResumeFontStack(data?.fontFamily);
  const skillLines = getSkillLines(data?.skills);

  return (
    <div
      style={{
        background: '#ffffff',
        color: '#1F2937',
        padding: '32px',
        fontFamily: selectedFont,
        textRendering: 'optimizeLegibility',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        minHeight: '100%',
      }}
    >
      {/* Header */}
      <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 700, marginBottom: '12px' }}>
        {data?.personal?.name || 'Your Name'}
      </h1>
      <p
        style={{
          margin: 0,
          color: '#6B7280',
          fontSize: '0.9rem',
          marginBottom: '16px',
          display: 'flex',
          gap:'12px',
          flexWrap: 'wrap',
        }}
      >
        {data?.personal?.email && <span>{data.personal.email}</span>}
        {data?.personal?.phone && <span>•</span>}
        {data?.personal?.phone && <span>{data.personal.phone}</span>}
      </p>

      {data?.personal?.summary && (
        <section style={{ marginBottom: '32px' }}>
          <p style={{ margin: 0, lineHeight: 1.6, color: '#6B7280' }}>
            {data.personal.summary}
          </p>
        </section>
      )}

      {data?.experience && data.experience.length > 0 && (
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.1em' }}>
            Experience
          </h2>
          {data.experience.map((exp, idx) => (
            <div key={idx} style={{ marginBottom: '16px' }}>
              <p style={{ margin: 0, fontWeight: 600 }}>{exp.position}</p>
              <p style={{ margin: 0, color: '#6B7280', fontSize: '0.9rem' }}>
                {exp.company} â€¢ {exp.startDate} - {exp.endDate}
              </p>
            </div>
          ))}
        </section>
      )}

      {data?.education && data.education.length > 0 && (
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.1em' }}>
            Education
          </h2>
          {data.education.map((edu, idx) => (
            <div key={idx} style={{ marginBottom: '16px' }}>
              <p style={{ margin: 0, fontWeight: 600 }}>{edu.degree}</p>
              <p style={{ margin: 0, color: '#6B7280', fontSize: '0.9rem' }}>
                {edu.school} â€¢ {edu.graduationYear}
              </p>
              {edu.gpa && (
                <p style={{ margin: 0, color: '#6B7280', fontSize: '0.9rem' }}>
                  GPA / Percentage: {edu.gpa}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {skillLines.length > 0 && (
        <section>
          <h2 style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.1em' }}>
            Skills
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {skillLines.map((skill, idx) => (
              <p key={idx} style={{ margin: 0, color: '#6B7280', lineHeight: 1.8 }}>
                {skill}
              </p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


