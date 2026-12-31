import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { authCopy } from '@/components/auth-example';
import { SignInForm } from '@/components/organisms/sign-in-form';

const copy = authCopy.en;

const submitLocked = (name: string) =>
  expect(screen.getByRole('button', { name })).toHaveAttribute('aria-disabled', 'true');

describe('SignInForm', () => {
  it('says what is missing, and then what is wrong with the email (WCAG 3.3.1, 3.3.2)', async () => {
    const onSubmit = vi.fn();
    render(<SignInForm labels={copy.signIn} onSubmit={onSubmit} />);
    submitLocked('Sign in');
    await userEvent.type(screen.getByLabelText(/^Email/), 'not-an-email');
    submitLocked('Sign in');
    await userEvent.type(screen.getByLabelText(/^Password/), 'secret-value');
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText('Write a valid email.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits and lists ghost, secondary and primary, so the primary sits rightmost', async () => {
    const onSubmit = vi.fn();
    const onForgotPassword = vi.fn();
    const onCreateAccount = vi.fn();
    render(
      <SignInForm
        labels={copy.signIn}
        onSubmit={onSubmit}
        onForgotPassword={onForgotPassword}
        onCreateAccount={onCreateAccount}
      />,
    );
    const order = screen.getAllByRole('button').map((button) => button.dataset.button);
    expect(order.filter(Boolean)).toEqual(['ghost', 'secondary', 'primary']);
    await userEvent.type(screen.getByLabelText(/^Email/), ' ana@example.com ');
    await userEvent.type(screen.getByLabelText(/^Password/), 'secret-value');
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(onSubmit).toHaveBeenCalledWith({ email: 'ana@example.com', password: 'secret-value' });
    await userEvent.click(screen.getByRole('button', { name: 'Create an account' }));
    await userEvent.click(screen.getByRole('button', { name: 'Forgot your password?' }));
    expect(onCreateAccount).toHaveBeenCalledOnce();
    expect(onForgotPassword).toHaveBeenCalledOnce();
  });

  it('lets the device fill in the email and the password (WCAG 1.3.5, 3.3.8)', () => {
    render(<SignInForm labels={copy.signIn} onSubmit={vi.fn()} defaultEmail="ana@example.com" />);
    expect(screen.getByLabelText(/^Email/)).toHaveAttribute('autocomplete', 'username');
    expect(screen.getByLabelText(/^Email/)).toHaveValue('ana@example.com');
    expect(screen.getByLabelText(/^Password/)).toHaveAttribute('autocomplete', 'current-password');
  });

  it('does nothing while it signs in', async () => {
    const onSubmit = vi.fn();
    render(
      <SignInForm
        labels={copy.signIn}
        onSubmit={onSubmit}
        defaultEmail="ana@example.com"
        pending
      />,
    );
    await userEvent.type(screen.getByLabelText(/^Password/), 'secret-value{Enter}');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <SignInForm
        labels={copy.signIn}
        onSubmit={vi.fn()}
        ref={ref}
        className="extra"
        data-testid="root"
      />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
