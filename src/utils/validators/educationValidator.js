export function validateEducation(education = []) {
  const errors = [];

  if (!education || education.length === 0) {
    errors.push('Education required');
    return errors;
  }

  education.forEach((edu, index) => {
    if (!edu.degree) errors.push(`Education ${index + 1}: Missing degree`);
    if (!edu.school) errors.push(`Education ${index + 1}: Missing institution`);
    if (!edu.graduationYear) errors.push(`Education ${index + 1}: Missing year`);
  });

  return errors;
}
