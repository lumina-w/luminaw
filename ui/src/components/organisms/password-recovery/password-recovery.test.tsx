import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { authCopy } from '@/components/auth-example';
import { PasswordRecovery } from '@/components/organisms/password-recovery';

const copy = authCopy.en;
const props = {
  labels: copy.recovery,
  step: 'verify' as const,
  onSendCode: () => undefined,
  onVerify: () => undefined,
  onReset: () => undefined,
};

const submitLocked = (name: string) =>
  expect(screen.getByRole('button', { name })).toHaveAttribute('aria-disabled', 'true');

describe('PasswordRecovery', () => {
  it('names its step and verifies with the only method there is (WCAG 4.1.2)', async () => {
    const onVerify = vi.fn();
    render(
      <PasswordRecovery
        labels={copy.recovery}
        step="verify"
        methods={['authenticator']}
        onSendCode={vi.fn()}
        onVerify={onVerify}
        onReset={vi.fn()}
      />,
    );
    expect(screen.getByRole('progressbar', { name: 'Step 1 of 2' })).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText(/^Email/), 'ana@example.com');
    submitLocked('Verify');
    await userEvent.type(screen.getByLabelText(/^Code from the app/), '654321');
    await userEvent.click(screen.getByRole('button', { name: 'Verify' }));
    expect(onVerify).toHaveBeenCalledWith({
      email: 'ana@example.com',
      method: 'authenticator',
      code: '654321',
    });
  });

  it('sends the email code and then opens the code input', async () => {
    const onSendCode = vi.fn();
    const props = {
      labels: copy.recovery,
      step: 'verify' as const,
      methods: ['email' as const],
      onSendCode,
      onVerify: vi.fn(),
      onReset: vi.fn(),
    };
    const { rerender } = render(<PasswordRecovery {...props} />);
    await userEvent.type(screen.getByLabelText(/^Email/), 'ana@example.com');
    await userEvent.click(screen.getByRole('button', { name: 'Send code' }));
    expect(onSendCode).toHaveBeenCalledWith('ana@example.com');
    rerender(<PasswordRecovery {...props} codeSentAt={Date.now()} />);
    expect(screen.getByLabelText(/^Code from the email/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Resend in/ })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
  });

  it('asks for another code when the email changes', async () => {
    const methods = ['email' as const];
    const { rerender } = render(<PasswordRecovery {...props} methods={methods} />);
    const email = screen.getByLabelText(/^Email/);
    await userEvent.type(email, 'ana@example.com');
    await userEvent.click(screen.getByRole('button', { name: 'Send code' }));
    rerender(<PasswordRecovery {...props} methods={methods} codeSentAt={Date.now()} />);
    expect(screen.queryByRole('button', { name: 'Send code' })).not.toBeInTheDocument();
    await userEvent.type(email, '.co');
    expect(screen.getByRole('button', { name: 'Send code' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Verify' })).not.toBeInTheDocument();
  });

  it('says what is wrong before it saves the new password (WCAG 3.3.1)', async () => {
    const onReset = vi.fn();
    render(
      <PasswordRecovery
        labels={copy.recovery}
        step="reset"
        onSendCode={vi.fn()}
        onVerify={vi.fn()}
        onReset={onReset}
      />,
    );
    expect(screen.getByRole('progressbar', { name: 'Step 2 of 2' })).toBeInTheDocument();
    submitLocked(copy.recovery.save);
    await userEvent.type(screen.getByLabelText(/^New password/), 'a-long-password');
    await userEvent.type(screen.getByLabelText(/^Repeat the password/), 'a-long-passwore');
    await userEvent.click(screen.getByRole('button', { name: copy.recovery.save }));
    expect(screen.getByText('The passwords do not match.')).toBeInTheDocument();
    expect(onReset).not.toHaveBeenCalled();
    await userEvent.clear(screen.getByLabelText(/^Repeat the password/));
    await userEvent.type(screen.getByLabelText(/^Repeat the password/), 'a-long-password');
    await userEvent.click(screen.getByRole('button', { name: copy.recovery.save }));
    expect(onReset).toHaveBeenCalledWith('a-long-password');
  });

  it('says what is missing before the method and the code (WCAG 3.3.2)', async () => {
    const onSendCode = vi.fn();
    render(<PasswordRecovery {...props} onSendCode={onSendCode} />);
    const method = screen.getByRole('combobox', { name: /^Verify with/ });
    expect(method).toHaveAccessibleDescription(/Write your email first/);
    await userEvent.type(screen.getByLabelText(/^Email/), 'ana@example.com{Enter}');
    expect(onSendCode).not.toHaveBeenCalled();
  });

  it('lets the device fill in the email, the code and the password (WCAG 1.3.5)', () => {
    const { container } = render(<PasswordRecovery {...props} methods={['authenticator']} />);
    const purposes = [...container.querySelectorAll('input')].map((input) => input.autocomplete);
    expect(purposes).toEqual(['username', 'one-time-code', 'new-password', 'new-password']);
  });

  it('offers a way back and one for who lost everything', async () => {
    const onCancel = vi.fn();
    const onLostAccess = vi.fn();
    render(<PasswordRecovery {...props} onCancel={onCancel} onLostAccess={onLostAccess} />);
    await userEvent.click(screen.getByRole('button', { name: 'Back to sign in' }));
    await userEvent.click(screen.getByRole('button', { name: /^I lost access/ }));
    expect(onCancel).toHaveBeenCalledOnce();
    expect(onLostAccess).toHaveBeenCalledOnce();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <PasswordRecovery {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
