export function extractKeywords(jobDescription = '') {
  return [...new Set(
    jobDescription
      .toLowerCase()
      .split(/\W+/)
      .filter((word) => word.length > 4)
  )];
}

export function matchKeywords(resumeText = '', keywords = []) {
  if (!keywords.length) {
    return {
      matched: [],
      missing: [],
      score: 0,
    };
  }

  const normalizedResumeText = resumeText.toLowerCase();
  const matches = keywords.filter((keyword) => normalizedResumeText.includes(keyword));

  return {
    matched: matches,
    missing: keywords.filter((keyword) => !normalizedResumeText.includes(keyword)),
    score: (matches.length / keywords.length) * 100,
  };
}
