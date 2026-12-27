import { getEmailError, getPasswordError } from './validation';

describe('getEmailError', () => {
  test('accepts a valid email', () => {
    expect(getEmailError('user@example.com')).toBe('');
  });

  test('requires an email', () => {
    expect(getEmailError('')).toBe('Email is required');
  });

  test.each(['user', 'user@', '@example.com', 'user example@mail.com'])(
    'rejects %s',
    (email) => {
      expect(getEmailError(email)).toBe('Enter a valid email address');
    }
  );
});

describe('getPasswordError', () => {
  test('accepts a password that meets every rule', () => {
    expect(getPasswordError('Passw0rd!')).toBe('');
  });

  test('accepts exactly 8 characters', () => {
    expect(getPasswordError('Passw0r!')).toBe('');
  });

  test.each([
    ['', 'Password is required'],
    ['Pas0rd!', 'Password must be at least 8 characters'],
    ['PASSW0RD!', 'Password needs a lowercase letter'],
    ['passw0rd!', 'Password needs an uppercase letter'],
    ['Password!', 'Password needs a number'],
    ['Passw0rdd', 'Password needs a special character'],
  ])('rejects "%s"', (password, message) => {
    expect(getPasswordError(password)).toBe(message);
  });
});