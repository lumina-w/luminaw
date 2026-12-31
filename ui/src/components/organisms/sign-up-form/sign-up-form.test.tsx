import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { authCopy } from '@/components/auth-example';
import { SignUpForm } from '@/components/organisms/sign-up-form';

const copy = authCopy.en;

const submitLocked = (name: string) =>
  expect(screen.getByRole('button', { name })).toHaveAttribute('aria-disabled', 'true');

describe('SignUpForm', () => {
  it('says what is missing, and then what is wrong in each field (WCAG 3.3.1, 3.3.2)', async () => {
    const onSubmit = vi.fn();
    render(<SignUpForm labels={copy.signUp} terms={copy.terms} onSubmit={onSubmit} />);
    await userEvent.type(screen.getByLabelText(/^Full name/), 'Ana Restrepo');
    await userEvent.type(screen.getByLabelText(/^Email/), 'ana@example.com');
    await userEvent.type(screen.getByLabelText(/^Password/), 'short');
    await userEvent.type(screen.getByLabelText(/^Repeat the password/), 'other');
    submitLocked('Create account');
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }));
    expect(screen.getByText('Use at least 12 characters.')).toBeInTheDocument();
    expect(screen.getByText('The passwords do not match.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    await userEvent.clear(screen.getByLabelText(/^Password/));
    await userEvent.type(screen.getByLabelText(/^Password/), 'a-long-password');
    await userEvent.clear(screen.getByLabelText(/^Repeat the password/));
    await userEvent.type(screen.getByLabelText(/^Repeat the password/), 'a-long-password');
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }));
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Ana Restrepo',
      email: 'ana@example.com',
      password: 'a-long-password',
    });
  });

  it('lets the device fill in each field (WCAG 1.3.5)', () => {
    render(<SignUpForm labels={copy.signUp} onSubmit={vi.fn()} />);
    expect(screen.getByLabelText(/^Full name/)).toHaveAttribute('autocomplete', 'name');
    expect(screen.getByLabelText(/^Email/)).toHaveAttribute('autocomplete', 'email');
    expect(screen.getByLabelText(/^Password/)).toHaveAttribute('autocomplete', 'new-password');
  });

  it('goes back to the sign-in', async () => {
    const onSignIn = vi.fn();
    render(<SignUpForm labels={copy.signUp} onSubmit={vi.fn()} onSignIn={onSignIn} />);
    await userEvent.click(screen.getByRole('button', { name: 'I already have an account' }));
    expect(onSignIn).toHaveBeenCalledOnce();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <SignUpForm
        labels={copy.signUp}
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
