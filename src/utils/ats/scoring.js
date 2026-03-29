export function calculateATSScore({
  keywordScore,
  experienceScore,
  skillsScore,
  formattingScore,
  readabilityScore,
}) {
  return (
    keywordScore * 0.3 +
    experienceScore * 0.25 +
    skillsScore * 0.2 +
    formattingScore * 0.15 +
    readabilityScore * 0.1
  );
}
