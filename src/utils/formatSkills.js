export function getSkillLines(skills = []) {
  if (!Array.isArray(skills)) {
    return [];
  }

  return skills
    .flatMap((skill) => {
      if (typeof skill !== 'string') {
        return [];
      }

      return skill
        .split(/\r?\n|\u2022|\u00B7/)
        .map((item) => item.trim())
        .filter(Boolean);
    });
}
