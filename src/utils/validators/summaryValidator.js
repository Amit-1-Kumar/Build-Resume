export function validateSummary(summary = '') {
  const errors = [];
  const normalized = summary.trim();

  if (!normalized || normalized.length < 50) {
    errors.push('Summary too short (min 50 chars)');
  }

  if (normalized.length > 300) {
    errors.push('Summary too long');
  }

  const weakWords = ['hardworking', 'dedicated', 'looking for opportunity'];

  weakWords.forEach((word) => {
    if (normalized.toLowerCase().includes(word)) {
      errors.push(`Avoid weak phrase: "${word}"`);
    }
  });

  return errors;
}
