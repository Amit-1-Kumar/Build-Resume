export function validatePersonal(personal = {}) {
  const errors = [];

  if (!personal.name || personal.name.trim().length < 3) {
    errors.push('Full name is required');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(personal.email || '')) {
    errors.push('Invalid email format');
  }

  const phoneValue = (personal.phone || '').replace(/[+\-\s()]/g, '');
  const phoneRegex = /^[0-9]{10,15}$/;
  if (!phoneRegex.test(phoneValue)) {
    errors.push('Invalid phone number');
  }

  return errors;
}
