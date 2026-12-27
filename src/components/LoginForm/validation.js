import { validate } from 'email-validator';

export function getEmailError(email) {
  if (!email) return 'Email is required';
  if (!validate(email)) return 'Enter a valid email address';
  return '';
}

export function getPasswordError(password) {
  if (!password) return 'Password is required';
  if (password.length < 8) return 'Password must be at least 8 characters';
  if (!/[a-z]/.test(password)) return 'Password needs a lowercase letter';
  if (!/[A-Z]/.test(password)) return 'Password needs an uppercase letter';
  if (!/[0-9]/.test(password)) return 'Password needs a number';
  if (!/[^A-Za-z0-9\s]/.test(password)) return 'Password needs a special character';
  return '';
}