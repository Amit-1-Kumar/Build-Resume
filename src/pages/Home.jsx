import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/UI/Button';

export default function Home() {
  const features = [
    {
      icon: '✏️',
      title: 'Smart Editor',
      description: 'Real-time resume editing with live preview',
    },
    {
      icon: '🎨',
      title: 'Beautiful Templates',
      description: 'Professionally designed templates ready to use',
    },
    {
      icon: '📥',
      title: 'One-Click Export',
      description: 'Download your resume as PDF instantly',
    },
    {
      icon: '✨',
      title: 'Premium Features',
      description: 'Glassmorphism design with smooth animations',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const featureCardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
    hover: {
      y: -8,
      boxShadow: '0 20px 40px rgba(94, 234, 212, 0.2)',
      transition: { duration: 0.3 },
    },
  };

  const homePrimaryButtonStyle = {
    background: '#0F2F2F',
    color: '#FFFFFF',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '12px',
    boxShadow: '0 12px 24px rgba(4, 47, 46, 0.18)',
    fontSize: '0.95rem',
    padding: '12px 32px',
  };

  const heroButtonStyle = {
    background: '#0F2F2F',
    color: '#FFFFFF',
    border: '1px solid rgba(94, 234, 212, 0.18)',
    borderRadius: '16px',
    boxShadow: '0 18px 36px rgba(4, 47, 46, 0.28)',
    fontSize: '1rem',
    padding: '12px 48px',
    minWidth: '240px',
  };

  const homeSecondaryButtonStyle = {
    background: 'rgba(255, 255, 255, 0.9)',
    color: '#0F2F2F',
    border: '1px solid rgba(4, 47, 46, 0.14)',
    borderRadius: '12px',
    boxShadow: '0 10px 22px rgba(4, 47, 46, 0.08)',
    fontSize: '0.95rem',
    padding: '12px 32px',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #134E4A 0%, #0F766E 50%, #042F2E 100%)',
        padding: '32px',
      }}
    >
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center',
          marginBottom: '32px',
        }}
      >
        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          style={{
            fontSize: '3rem',
            fontWeight: 700,
            color: '#FFFFFF',
            marginBottom: '16px',
            textShadow: `0 4px 20px rgba(0, 0, 0, 0.3)`,
          }}
        >
          Build Your Perfect Resume
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          style={{
            fontSize: '1.25rem',
            color: 'rgba(255, 255, 255, 0.9)',
            marginBottom: '32px',
            maxWidth: '600px',
            margin: '0 auto 32px',
          }}
        >
          Create a professional resume in minutes with our AI-powered builder
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          <Link to="/builder" style={{ textDecoration: 'none' }}>
            <motion.div
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              style={{ display: 'inline-block', marginBottom: '16px' }}
            >
              <Button 
                variant="primary" 
                size="lg"
                style={heroButtonStyle}
              >
                🚀 Start Building Now
              </Button>
            </motion.div>
          </Link>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', marginTop: '12px' }}>
            Free • Just Signup and You're Done • Takes 5 minutes
          </p>
        </motion.div>
      </motion.div>

      {/* Features Grid with Box Container */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          marginBottom: '32px',
          padding: '32px',
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '24px',
          border: `1px solid rgba(94, 234, 212, 0.2)`,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '32px',
          }}
        >
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            variants={featureCardVariants}
            whileHover="hover"
            style={{
              background: 'rgba(255, 255, 255, 0.03)',
              backdropFilter: 'blur(10px)',
              borderRadius: '16px',
              border: '1px solid rgba(94, 234, 212, 0.15)',
              padding: '32px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 300ms ease-in-out',
            }}
          >
            <motion.div
              style={{ fontSize: '3rem', marginBottom: '16px' }}
              whileHover={{ scale: 1.2, rotate: 10 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              {feature.icon}
            </motion.div>
            <h3
              style={{
                fontSize: '1.3rem',
                fontWeight: 600,
                marginBottom: '12px',
                color: '#FFFFFF',
              }}
            >
              {feature.title}
            </h3>
            <p
              style={{
                color: '#5EEAD4',
                lineHeight: 1.6,
                margin: 0,
                fontSize: '0.95rem',
              }}
            >
              {feature.description}
            </p>
          </motion.div>
        ))}
        </motion.div>
      </motion.div>

      {/* Sample Resume Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          marginBottom: '32px',
          background: 'white',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: `0 20px 60px rgba(0, 0, 0, 0.15)`,
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', minHeight: '650px' }}>
          {/* Sample Resume Content */}
          <div style={{
            padding: '32px',
            background: 'white',
            color: '#0F2F2F',
            fontFamily: 'Georgia, serif',
            overflowY: 'auto',
          }}>
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ 
                fontSize: '2rem', 
                fontWeight: 700, 
                marginBottom: '8px',
                color: '#0F2F2F'
              }}>
                Sarah Johnson
              </h2>
              <p style={{ 
                color: '#0a433b', 
                fontSize: '0.95rem',
                marginBottom: '12px',
                margin: 0,
              }}>
                sarah.johnson@email.com | (555) 123-4567 | sarahjohnson.dev
              </p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ 
                fontSize: '1.1rem', 
                fontWeight: 700, 
                color: '#0F2F2F',
                marginBottom: '8px',
                borderBottom: `2px solid #0f2f2f`,
                paddingBottom: '8px',
              }}>
                PROFESSIONAL SUMMARY
              </h3>
              <p style={{ lineHeight: 1.6, color: '#444', fontSize: '0.9rem', margin: 0 }}>
                Results-driven Product Manager with 5+ years of experience leading cross-functional teams to deliver innovative digital solutions. Proven track record of increasing user engagement by 45% and reducing customer churn by 30%.
              </p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ 
                fontSize: '1.1rem', 
                fontWeight: 700, 
                color: '#0F2F2F',
                marginBottom: '8px',
                borderBottom: `2px solid #0f2f2f`,
                paddingBottom: '8px',
              }}>
                EXPERIENCE
              </h3>
              <div style={{ marginBottom: '12px' }}>
                <p style={{ fontWeight: 700, color: '#0F2F2F', margin: 0, fontSize: '0.95rem' }}>Senior Product Manager</p>
                <p style={{ color: '#0f2f2f', fontSize: '0.85rem', margin: '4px 0', fontStyle: 'italic' }}>Tech Innovations Inc. | 2021 - Present</p>
                <ul style={{ margin: `8px 0 0 20px`, fontSize: '0.85rem', lineHeight: 1.6, color: '#444' }}>
                  <li>Led product strategy for mobile app with 2M+ users</li>
                  <li>Increased user retention by 40% through UX improvements</li>
                  <li>Managed $2M+ annual product budget</li>
                </ul>
              </div>
              <div>
                <p style={{ fontWeight: 700, color: '#0F2F2F', margin: 0, fontSize: '0.95rem' }}>Product Analyst</p>
                <p style={{ color: '#0f2f2f', fontSize: '0.85rem', margin: '4px 0', fontStyle: 'italic' }}>Digital Solutions Ltd. | 2019 - 2021</p>
                <ul style={{ margin: `8px 0 0 20px`, fontSize: '0.85rem', lineHeight: 1.6, color: '#444' }}>
                  <li>Analyzed user data to improve product features</li>
                  <li>Collaborated with engineering and design teams</li>
                </ul>
              </div>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <h3 style={{ 
                fontSize: '1.1rem', 
                fontWeight: 700, 
                color: '#0F2F2F',
                marginBottom: '8px',
                borderBottom: `2px solid #0f2f2f`,
                paddingBottom: '8px',
              }}>
                EDUCATION
              </h3>
              <p style={{ fontWeight: 700, color: '#0F2F2F', margin: 0, fontSize: '0.95rem' }}>Master of Business Administration</p>
              <p style={{ color: '#0f2f2f', fontSize: '0.85rem', margin: 0 }}>Stanford University | 2019</p>
            </div>

            <div>
              <h3 style={{ 
                fontSize: '1.1rem', 
                fontWeight: 700, 
                color: '#0F2F2F',
                marginBottom: '8px',
                borderBottom: `2px solid #0f2f2f`,
                paddingBottom: '8px',
              }}>
                SKILLS
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#444', lineHeight: 1.8, margin: 0 }}>
                <strong>Core:</strong> Product Management • Agile/Scrum • Strategic Planning • Team Leadership<br/>
                <strong>Technical:</strong> Python • SQL • Google Analytics • Tableau<br/>
                <strong>Soft:</strong> Communication • Problem Solving • Data Analysis
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(94, 234, 212, 0.12) 0%, rgba(94, 234, 212, 0.05) 100%)',
            padding: '32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ marginBottom: '32px' }}
            >
              <h2 style={{
                fontSize: '1.8rem',
                fontWeight: 700,
                color: '#0F2F2F',
                marginBottom: '16px',
                lineHeight: 1.3,
              }}>
                Ready to build your future?
              </h2>
            </motion.div>

            <p style={{
              color: '#0D9488',
              fontSize: '0.95rem',
              lineHeight: 1.8,
              marginBottom: '32px',
              maxWidth: '320px',
              fontWeight: 500,
            }}>
              Join thousands of professionals who have advanced their careers with our builder. Get started today and see the difference a professional resume makes.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
              <Link to="/builder" style={{ textDecoration: 'none' }}>
                <motion.div
                  whileHover={{ scale: 1 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <Button 
                    variant="primary" 
                    size="lg"
                    style={{ ...homePrimaryButtonStyle, width: '100%' }}
                  >
                    Create My Resume
                  </Button>
                </motion.div>
              </Link>

              <Link to="/templates" style={{ textDecoration: 'none' }}>
                <motion.div
                  whileHover={{ scale: 1 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <Button 
                    variant="secondary" 
                    size="lg"
                    style={{ ...homeSecondaryButtonStyle, width: '100%' }}
                  >
                    View All Templates
                  </Button>
                </motion.div>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center',
          padding: '32px 48px',
          background: 'rgba(94, 234, 212, 0.08)',
          backdropFilter: 'blur(10px)',
          borderRadius: '24px',
          border: '2px solid #5EEAD4',
          boxShadow: `0 0 30px rgba(94, 234, 212, 0.15)`,
        }}
      >
        <h2
          style={{
            color: '#0F2F2F',
            marginBottom: '16px',
            fontSize: '1.8rem',
            fontWeight: 700,
          }}
        >
          Ready to create your resume?
        </h2>
        <Link to="/builder" style={{ textDecoration: 'none' }}>
          <motion.div
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            style={{ display: 'inline-block' }}
          >
            <Button 
              variant="primary" 
              size="lg"
              style={homePrimaryButtonStyle}
            >
              Get Started →
            </Button>
          </motion.div>
        </Link>
      </motion.div>
    </div>
  );
}
