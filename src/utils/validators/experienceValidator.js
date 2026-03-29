const strongActionVerbRegex = /^(developed|built|designed|implemented|optimized)/i;

function getBulletLines(description = '') {
  return description
    .split('\n')
    .map((line) => line.replace(/^[-*•]\s*/, '').trim())
    .filter(Boolean);
}

export function validateExperience(experience = []) {
  const errors = [];

  if (!experience || experience.length === 0) {
    errors.push('Experience section required');
    return errors;
  }

  experience.forEach((job, index) => {
    if (!job.position) errors.push(`Job ${index + 1}: Missing title`);
    if (!job.company) errors.push(`Job ${index + 1}: Missing company`);

    const bullets = getBulletLines(job.description);

    if (bullets.length < 3) {
      errors.push(`Job ${index + 1}: Minimum 3 bullet points required`);
    }

    bullets.forEach((bullet, bulletIndex) => {
      if (bullet.split(/\s+/).length > 20) {
        errors.push(`Job ${index + 1} Bullet ${bulletIndex + 1}: Too long`);
      }

      if (!/\d/.test(bullet)) {
        errors.push(`Job ${index + 1} Bullet ${bulletIndex + 1}: Add measurable impact`);
      }

      if (!strongActionVerbRegex.test(bullet)) {
        errors.push(`Job ${index + 1} Bullet ${bulletIndex + 1}: Use strong action verb`);
      }
    });
  });

  return errors;
}
