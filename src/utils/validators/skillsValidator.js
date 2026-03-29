export function validateSkills(skills = []) {
  const errors = [];

  if (!skills || skills.length < 5) {
    errors.push('Minimum 5 skills required');
  }

  if (skills.length > 15) {
    errors.push('Too many skills (max 15)');
  }

  const softSkills = ['team player', 'hardworking', 'good communication'];

  const normalizedSkills = skills.map((skill) => skill.toLowerCase().trim());
  const hasOnlySoft =
    normalizedSkills.length > 0 &&
    normalizedSkills.every((skill) => softSkills.includes(skill));

  if (hasOnlySoft) {
    errors.push('Add technical skills');
  }

  return errors;
}
