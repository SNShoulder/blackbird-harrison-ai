import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from '.';

test('renders sign in page', () => {
  render(<LoginForm />);
  const signInText = screen.getByText("Sign in");
  expect(signInText).toBeInTheDocument();
});

test('shows errors and no success message for empty fields', () => {
  render(<LoginForm />);
  userEvent.click(screen.getByRole('button', { name: /sign in/i }));
  expect(screen.getByText('Email is required')).toBeInTheDocument();
  expect(screen.getByText('Password is required')).toBeInTheDocument();
  expect(screen.queryByText('Login Successful')).not.toBeInTheDocument();
});

test('shows the success message for valid input', () => {
  render(<LoginForm />);
  userEvent.type(screen.getByLabelText(/email address/i), 'user@example.com');
  userEvent.type(screen.getByLabelText(/password/i), 'Passw0rd!');
  userEvent.click(screen.getByRole('button', { name: /sign in/i }));
  expect(screen.getByRole('alert')).toHaveTextContent('Login Successful');
});