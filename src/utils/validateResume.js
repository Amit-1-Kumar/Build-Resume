import { validatePersonal } from './validators/personalValidator';
import { validateSummary } from './validators/summaryValidator';
import { validateSkills } from './validators/skillsValidator';
import { validateExperience } from './validators/experienceValidator';
import { validateEducation } from './validators/educationValidator';
import { extractKeywords, matchKeywords } from './ats/keywordMatcher';
import { calculateATSScore } from './ats/scoring';

function getResumeText(resume) {
  return [
    resume.personal?.name,
    resume.personal?.email,
    resume.personal?.phone,
    resume.personal?.portfolio,
    resume.personal?.github,
    resume.personal?.linkedin,
    resume.personal?.summary,
    ...(resume.skills || []),
    ...(resume.experience || []).flatMap((item) => [
      item.position,
      item.company,
      item.description,
    ]),
    ...(resume.education || []).flatMap((item) => [
      item.school,
      item.degree,
      item.field,
      item.gpa,
    ]),
    ...(resume.projects || []).flatMap((item) => [
      item.name,
      item.technologies,
      item.description,
      item.link,
    ]),
    ...(resume.certifications || []).flatMap((item) => [
      item.name,
      item.issuer,
      item.year,
    ]),
    ...(resume.achievements || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

function scoreExperience(experience = []) {
  if (!experience.length) return 0;

  let score = 100;
  experience.forEach((item) => {
    const bullets = (item.description || '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (bullets.length < 3) score -= 20;
    if (!/\d/.test(item.description || '')) score -= 15;
  });

  return Math.max(0, score);
}

function scoreSkills(skills = []) {
  if (skills.length < 5) return 40;
  if (skills.length > 15) return 60;
  return 100;
}

function scoreReadability(resume) {
  const summaryLength = (resume.personal?.summary || '').length;
  if (!summaryLength) return 50;
  if (summaryLength <= 300) return 100;
  return 70;
}

export function validateResume(resume, options = {}) {
  const errors = [
    ...validatePersonal(resume.personal),
    ...validateSummary(resume.personal?.summary),
    ...validateSkills(resume.skills),
    ...validateExperience(resume.experience),
    ...validateEducation(resume.education),
  ];

  const warnings = [];

  if ((resume.projects || []).length === 0) {
    warnings.push('Projects section is recommended');
  }

  if ((resume.certifications || []).length === 0) {
    warnings.push('Certifications can improve ATS strength');
  }

  const resumeText = getResumeText(resume);
  const keywords = extractKeywords(options.jobDescription || '');
  const keywordMatch = matchKeywords(resumeText, keywords);

  if (!options.jobDescription) {
    warnings.push('Add a job description for keyword matching');
  } else if (keywordMatch.score < 60) {
    warnings.push('Keyword match is below 60%');
  }

  const formattingScore = options.isSinglePageA4 ? 100 : 55;
  if (!options.isSinglePageA4) {
    warnings.push('Resume exceeds one-page A4 limit');
  }

  const atsScore = Math.round(
    calculateATSScore({
      keywordScore: keywordMatch.score,
      experienceScore: scoreExperience(resume.experience),
      skillsScore: scoreSkills(resume.skills),
      formattingScore,
      readabilityScore: scoreReadability(resume),
    })
  );

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    atsScore,
    keywordMatch,
  };
}
