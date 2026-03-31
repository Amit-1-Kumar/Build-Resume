import { createContext, useMemo, useState } from 'react';
import { validateResume } from '../utils/validateResume';
import { getMissingSupabaseConfigMessage, isSupabaseConfigured, supabase } from '../lib/supabase';

export const ResumeContext = createContext();

export const ResumeProvider = ({ children }) => {
  const [resume, setResume] = useState({
    personal: {
      name: '',
      email: '',
      phone: '',
      address: '',
      portfolio: '',
      github: '',
      linkedin: '',
      summary: '',
    },
    jobDescription: '',
    education: [],
    experience: [],
    skills: [],
    projects: [],
    achievements: [],
    certifications: [],
    template: 'modern',
    fontFamily: 'inter',
  });

  const [savedResumes, setSavedResumes] = useState([]);
  const [activeSection, setActiveSection] = useState('personal');
  const [previewScale, setPreviewScale] = useState(1);
  const [saveToCloudLoading, setSaveToCloudLoading] = useState(false);
  const [saveToCloudError, setSaveToCloudError] = useState('');
  const [saveToCloudSuccess, setSaveToCloudSuccess] = useState('');

  const updateResume = (updates) => {
    setResume((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  const addEducation = (education) => {
    setResume((prev) => ({
      ...prev,
      education: [...prev.education, education],
    }));
  };

  const updateEducation = (index, education) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((edu, i) => (i === index ? education : edu)),
    }));
  };

  const removeEducation = (index) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  const addExperience = (experience) => {
    setResume((prev) => ({
      ...prev,
      experience: [...prev.experience, experience],
    }));
  };

  const updateExperience = (index, experience) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((exp, i) => (i === index ? experience : exp)),
    }));
  };

  const removeExperience = (index) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  const addSkill = (skill) => {
    setResume((prev) => ({
      ...prev,
      skills: [...prev.skills, skill],
    }));
  };

  const removeSkill = (index) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  const addProject = (project) => {
    setResume((prev) => ({
      ...prev,
      projects: [...prev.projects, project],
    }));
  };

  const updateProject = (index, project) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.map((item, i) => (i === index ? project : item)),
    }));
  };

  const removeProject = (index) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  const addAchievement = (achievement) => {
    setResume((prev) => ({
      ...prev,
      achievements: [...prev.achievements, achievement],
    }));
  };

  const removeAchievement = (index) => {
    setResume((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((_, i) => i !== index),
    }));
  };

  const addCertification = (certification) => {
    setResume((prev) => ({
      ...prev,
      certifications: [...prev.certifications, certification],
    }));
  };

  const updateCertification = (index, certification) => {
    setResume((prev) => ({
      ...prev,
      certifications: prev.certifications.map((item, i) => (i === index ? certification : item)),
    }));
  };

  const removeCertification = (index) => {
    setResume((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index),
    }));
  };

  const setTemplate = (templateName) => {
    setResume((prev) => ({
      ...prev,
      template: templateName,
    }));
  };

  const setResumeFont = (fontFamily) => {
    setResume((prev) => ({
      ...prev,
      fontFamily,
    }));
  };

  const saveResumeToCloud = async () => {
    setSaveToCloudLoading(true);
    setSaveToCloudError('');
    setSaveToCloudSuccess('');

    try {
      if (!isSupabaseConfigured || !supabase) {
        throw new Error(getMissingSupabaseConfigMessage());
      }

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        throw userError;
      }

      if (!user) {
        throw new Error('Please log in before saving your resume to the cloud.');
      }

      const { data, error } = await supabase.from('resumes').insert({
        content: JSON.stringify(resume),
        user_id: user.id,
      });

      if (error) {
        throw error;
      }

      setSavedResumes((prev) => [resume, ...prev]);
      setSaveToCloudSuccess('Resume saved to cloud successfully.');
      return data;
    } catch (error) {
      setSaveToCloudError(error?.message || 'Unable to save resume to cloud.');
      throw error;
    } finally {
      setSaveToCloudLoading(false);
    }
  };

  const loadUserResumes = async () => {
    try {
      if (!isSupabaseConfigured || !supabase) {
        throw new Error(getMissingSupabaseConfigMessage());
      }

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        throw userError;
      }

      if (!user) {
        return [];
      }

      const { data: resumes, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      const parsedResumes = resumes.map(resume => ({
        ...resume,
        content: JSON.parse(resume.content || '{}')
      }));

      setSavedResumes(parsedResumes);
      return parsedResumes;
    } catch (error) {
      console.error('Error loading user resumes:', error);
      return [];
    }
  };

  const validation = useMemo(
    () =>
      validateResume(resume, {
        jobDescription: resume.jobDescription,
        isSinglePageA4: previewScale >= 0.84,
      }),
    [resume, previewScale]
  );

  const value = {
    resume,
    setResume,
    updateResume,
    addEducation,
    updateEducation,
    removeEducation,
    addExperience,
    updateExperience,
    removeExperience,
    addSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    addAchievement,
    removeAchievement,
    addCertification,
    updateCertification,
    removeCertification,
    setTemplate,
    setResumeFont,
    activeSection,
    setActiveSection,
    previewScale,
    setPreviewScale,
    validation,
    savedResumes,
    setSavedResumes,
    saveResumeToCloud,
    loadUserResumes,
    saveToCloudLoading,
    saveToCloudError,
    saveToCloudSuccess,
  };

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
};
