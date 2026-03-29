import { useContext, useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { getMissingSupabaseConfigMessage, isSupabaseConfigured } from '../lib/supabase';
import { validateResume } from '../utils/validateResume';

export default function Dashboard() {
  const { profile, isAuthenticated } = useAuth();
  const [userResumes, setUserResumes] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalResumes: 0,
    averageAtsScore: 0,
    completionRate: 0,
    lastActive: null,
    resumesThisMonth: 0,
    skillsCount: 0,
    experienceCount: 0,
    educationCount: 0,
    projectsCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  // Fetch user data and analytics
  useEffect(() => {
    if (!isAuthenticated || !profile || !isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    const fetchUserData = async () => {
      try {
        setLoading(true);
        
        // Fetch all resumes for this user
        const { data: resumes, error: resumesError } = await supabase
          .from('resumes')
          .select('*')
          .eq('user_id', profile.id)
          .order('created_at', { ascending: false });

        if (resumesError) throw resumesError;

        // Calculate analytics from resumes
        const parsedResumes = resumes.map(resume => ({
          ...resume,
          content: JSON.parse(resume.content || '{}')
        }));

        const totalResumes = parsedResumes.length;
        const atsScores = parsedResumes
          .map(resume => {
            try {
              const validation = validateResume(resume.content, {
                jobDescription: resume.content.jobDescription || '',
                isSinglePageA4: true,
              });
              return validation.atsScore || 0;
            } catch {
              return 0;
            }
          })
          .filter(score => score > 0);

        const averageAtsScore = atsScores.length > 0 
          ? Math.round(atsScores.reduce((a, b) => a + b, 0) / atsScores.length)
          : 0;

        // Calculate completion rates
        const completionRates = parsedResumes.map(resume => {
          const content = resume.content;
          const sections = ['personal', 'education', 'experience', 'skills', 'projects', 'achievements', 'certifications'];
          const completedSections = sections.filter(section => {
            const sectionData = content[section];
            if (Array.isArray(sectionData)) return sectionData.length > 0;
            return sectionData && Object.keys(sectionData).length > 0;
          });
          return Math.round((completedSections.length / sections.length) * 100);
        });

        const averageCompletionRate = completionRates.length > 0
          ? Math.round(completionRates.reduce((a, b) => a + b, 0) / completionRates.length)
          : 0;

        // Count resumes created this month
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        const resumesThisMonth = parsedResumes.filter(resume => {
          const resumeDate = new Date(resume.created_at);
          return resumeDate.getMonth() === currentMonth && resumeDate.getFullYear() === currentYear;
        }).length;

        // Aggregate data across all resumes
        const allSkills = new Set();
        const allExperience = [];
        const allEducation = [];
        const allProjects = [];

        parsedResumes.forEach(resume => {
          const content = resume.content;
          if (content.skills) content.skills.forEach(skill => allSkills.add(skill));
          if (content.experience) allExperience.push(...content.experience);
          if (content.education) allEducation.push(...content.education);
          if (content.projects) allProjects.push(...content.projects);
        });

        setAnalytics({
          totalResumes,
          averageAtsScore,
          completionRate: averageCompletionRate,
          lastActive: resumes.length > 0 ? new Date(resumes[0].created_at) : null,
          resumesThisMonth,
          skillsCount: allSkills.size,
          experienceCount: allExperience.length,
          educationCount: allEducation.length,
          projectsCount: allProjects.length,
        });

        setUserResumes(parsedResumes);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [isAuthenticated, profile, refreshKey]);

  // Refresh data when component mounts or user logs in
  useEffect(() => {
    if (isAuthenticated) {
      setRefreshKey(prev => prev + 1);
    }
  }, [isAuthenticated]);

  const formatDate = (date) => {
    if (!date) return 'Never';
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getCompletionColor = (rate) => {
    if (rate >= 80) return '#10b981';
    if (rate >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getAtsColor = (score) => {
    if (score >= 90) return '#10b981';
    if (score >= 75) return '#f59e0b';
    if (score >= 60) return '#eab308';
    return '#ef4444';
  };

  if (!isAuthenticated) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #134E4A 0%, #0F766E 50%, #042F2E 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '24px',
            padding: '48px',
            textAlign: 'center',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            maxWidth: '400px',
          }}
        >
          <h2 style={{
            color: '#FFFFFF',
            fontSize: '1.8rem',
            fontWeight: 700,
            marginBottom: '16px',
          }}>
            Access Required
          </h2>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '1rem',
            marginBottom: '32px',
            lineHeight: 1.6,
          }}>
            Please log in to view your dashboard and resume analytics.
          </p>
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: '#5EEAD4',
                color: '#0F2F2F',
                border: 'none',
                borderRadius: '12px',
                padding: '16px 32px',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
                width: '100%',
              }}
            >
              Sign In
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #134E4A 0%, #0F766E 50%, #042F2E 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          style={{
            width: '40px',
            height: '40px',
            border: '4px solid rgba(255, 255, 255, 0.2)',
            borderTop: '4px solid #5EEAD4',
            borderRadius: '50%',
          }}
        />
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #134E4A 0%, #0F766E 50%, #042F2E 100%)',
      padding: '32px',
    }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          marginBottom: '32px',
          textAlign: 'center',
        }}
      >
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 700,
          marginBottom: '8px',
          background: 'linear-gradient(135deg, #50cc9f 0%, #56ab91 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
        }}>
          Welcome back, {profile?.name || 'User'}!
        </h1>
        <p style={{
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: '1.1rem',
          margin: 0,
        }}>
          Here's your resume building analytics and progress
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          maxWidth: '1400px',
          margin: '0 auto 32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px',
        }}
      >
        <motion.div
          whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(94, 234, 212, 0.2)' }}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '24px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            textAlign: 'center',
          }}
        >
          <h3 style={{
            color: '#5EEAD4',
            fontSize: '2.5rem',
            fontWeight: 700,
            margin: '0 0 8px 0',
          }}>
            {analytics.totalResumes}
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '0.9rem',
            margin: 0,
            fontWeight: 500,
          }}>
            Total Resumes
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(94, 234, 212, 0.2)' }}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '24px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            textAlign: 'center',
          }}
        >
          <h3 style={{
            color: getAtsColor(analytics.averageAtsScore),
            fontSize: '2.5rem',
            fontWeight: 700,
            margin: '0 0 8px 0',
          }}>
            {analytics.averageAtsScore}
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '0.9rem',
            margin: 0,
            fontWeight: 500,
          }}>
            Avg ATS Score
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(94, 234, 212, 0.2)' }}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '24px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            textAlign: 'center',
          }}
        >
          <h3 style={{
            color: getCompletionColor(analytics.completionRate),
            fontSize: '2.5rem',
            fontWeight: 700,
            margin: '0 0 8px 0',
          }}>
            {analytics.completionRate}%
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '0.9rem',
            margin: 0,
            fontWeight: 500,
          }}>
            Completion Rate
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(94, 234, 212, 0.2)' }}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '24px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            textAlign: 'center',
          }}
        >
          <h3 style={{
            color: '#f59e0b',
            fontSize: '2.5rem',
            fontWeight: 700,
            margin: '0 0 8px 0',
          }}>
            {analytics.resumesThisMonth}
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '0.9rem',
            margin: 0,
            fontWeight: 500,
          }}>
            This Month
          </p>
        </motion.div>
      </motion.div>

      {/* Detailed Analytics */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '32px',
      }}>
        {/* Content Analytics */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '24px',
            padding: '32px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <h2 style={{
            color: '#FFFFFF',
            fontSize: '1.5rem',
            fontWeight: 700,
            marginBottom: '24px',
          }}>
            Content Analytics
          </h2>
          
          <div style={{ display: 'grid', gap: '16px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>Skills Added</span>
              <span style={{ color: '#5EEAD4', fontSize: '1.2rem', fontWeight: 700 }}>
                {analytics.skillsCount}
              </span>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>Experience Entries</span>
              <span style={{ color: '#5EEAD4', fontSize: '1.2rem', fontWeight: 700 }}>
                {analytics.experienceCount}
              </span>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>Education Entries</span>
              <span style={{ color: '#5EEAD4', fontSize: '1.2rem', fontWeight: 700 }}>
                {analytics.educationCount}
              </span>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>Projects Added</span>
              <span style={{ color: '#5EEAD4', fontSize: '1.2rem', fontWeight: 700 }}>
                {analytics.projectsCount}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Recent Resumes */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '24px',
            padding: '32px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <h2 style={{
            color: '#FFFFFF',
            fontSize: '1.5rem',
            fontWeight: 700,
            marginBottom: '24px',
          }}>
            Recent Resumes
          </h2>
          
          {userResumes.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '32px',
              color: 'rgba(255, 255, 255, 0.6)',
            }}>
              <p style={{ fontSize: '1rem', marginBottom: '16px' }}>
                No resumes created yet
              </p>
              <Link to="/builder" style={{ textDecoration: 'none' }}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    background: '#5EEAD4',
                    color: '#0F2F2F',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '12px 24px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Create Your First Resume
                </motion.button>
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {userResumes.slice(0, 5).map((resume, index) => (
                <motion.div
                  key={resume.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ x: 4 }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    padding: '16px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                    <div>
                      <h4 style={{
                        color: '#FFFFFF',
                        fontSize: '1rem',
                        fontWeight: 600,
                        margin: '0 0 4px 0',
                      }}>
                        {resume.content.personal?.name || 'Untitled Resume'}
                      </h4>
                      <p style={{
                        color: 'rgba(255, 255, 255, 0.6)',
                        fontSize: '0.8rem',
                        margin: 0,
                      }}>
                        {formatDate(new Date(resume.created_at))}
                      </p>
                    </div>
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-end',
                      gap: '4px',
                    }}>
                      {(() => {
                        try {
                          const validation = validateResume(resume.content, {
                            jobDescription: resume.content.jobDescription || '',
                            isSinglePageA4: true,
                          });
                          return (
                            <span style={{
                              color: getAtsColor(validation.atsScore),
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              padding: '4px 8px',
                              borderRadius: '6px',
                              background: 'rgba(255, 255, 255, 0.1)',
                            }}>
                              ATS: {validation.atsScore || 0}
                            </span>
                          );
                        } catch {
                          return (
                            <span style={{
                              color: '#ef4444',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              padding: '4px 8px',
                              borderRadius: '6px',
                              background: 'rgba(255, 255, 255, 0.1)',
                            }}>
                              Error
                            </span>
                          );
                        }
                      })()}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {userResumes.length > 5 && (
                <p style={{
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontSize: '0.8rem',
                  textAlign: 'center',
                  margin: '16px 0 0 0',
                }}>
                  Showing 5 of {userResumes.length} resumes
                </p>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {/* Activity Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{
          maxWidth: '1400px',
          margin: '32px auto 0',
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '24px',
          padding: '32px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          textAlign: 'center',
        }}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <div>
            <p style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '0.9rem',
              margin: '0 0 4px 0',
            }}>
              Last Active
            </p>
            <p style={{
              color: '#5EEAD4',
              fontSize: '1.1rem',
              fontWeight: 600,
              margin: 0,
            }}>
              {formatDate(analytics.lastActive)}
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/builder" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  background: '#5EEAD4',
                  color: '#0F2F2F',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '12px 24px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Build New Resume
              </motion.button>
            </Link>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setRefreshKey(prev => prev + 1)}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#FFFFFF',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                padding: '12px 24px',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Refresh Data
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
