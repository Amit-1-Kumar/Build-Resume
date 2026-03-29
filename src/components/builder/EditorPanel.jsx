import { useContext } from 'react';
import { motion } from 'framer-motion';
import { ResumeContext } from '../../context/ResumeContext';
import PersonalInfo from '../Form/PersonalInfo';
import EducationForm from '../Form/EducationForm';
import ExperienceForm from '../Form/ExperienceForm';
import ProjectsForm from '../Form/ProjectsForm';
import AchievementsForm from '../Form/AchievementsForm';
import CertificationsForm from '../Form/CertificationsForm';
import SkillsForm from '../Form/SkillsForm';
import '../styles/PersonalInfo.css';

const sectionMeta = {
  personal: {
    title: 'Personal Information',
    description: 'Add your core contact details and professional summary.',
  },
  education: {
    title: 'Education',
    description: 'Fill in your academic background and degrees.',
  },
  experience: {
    title: 'Experience',
    description: 'Capture your roles, dates, and impact.',
  },
  projects: {
    title: 'Projects',
    description: 'Showcase practical work, tools used, and measurable results.',
  },
  achievements: {
    title: 'Achievements',
    description: 'Highlight awards, recognitions, and notable accomplishments.',
  },
  certifications: {
    title: 'Certifications',
    description: 'Add credentials that strengthen your profile.',
  },
  skills: {
    title: 'Skills',
    description: 'List the strengths you want highlighted on the resume.',
  },
};

export default function EditorPanel() {
  const { activeSection } = useContext(ResumeContext);

  const renderSection = () => {
    switch (activeSection) {
      case 'education':
        return <EducationForm />;
      case 'experience':
        return <ExperienceForm />;
      case 'projects':
        return <ProjectsForm />;
      case 'achievements':
        return <AchievementsForm />;
      case 'certifications':
        return <CertificationsForm />;
      case 'skills':
        return <SkillsForm />;
      case 'personal':
      default:
        return <PersonalInfo />;
    }
  };

  const currentSection = sectionMeta[activeSection] || sectionMeta.personal;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <div>
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#5EEAD4',
            marginBottom: '4px',
          }}
        >
          {currentSection.title}
        </motion.h3>
        <p
          style={{
            margin: 0,
            color: '#6B7280',
            fontSize: '0.95rem',
          }}
        >
          {currentSection.description}
        </p>
      </div>

      {renderSection()}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          fontSize: '0.75rem',
          color: '#6B7280',
          textAlign: 'center',
        }}
      >
        Changes update the resume preview as you type.
      </motion.p>
    </motion.div>
  );
}
