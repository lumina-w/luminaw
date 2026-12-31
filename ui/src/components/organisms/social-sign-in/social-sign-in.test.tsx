import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { authCopy } from '@/components/auth-example';
import { SignInForm } from '@/components/organisms/sign-in-form';
import { SignUpForm } from '@/components/organisms/sign-up-form';
import { SocialSignIn } from '@/components/organisms/social-sign-in';

const copy = authCopy.en;

describe('SocialSignIn', () => {
  it('shows the chosen providers with a name that holds their text (WCAG 2.5.3)', async () => {
    const onProvider = vi.fn();
    render(
      <SignInForm
        labels={copy.signIn}
        providers={['google', 'linkedin']}
        socialLabels={copy.social}
        onProvider={onProvider}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.queryByRole('button', { name: 'Continue with GitHub' })).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Continue with LinkedIn' }));
    expect(onProvider).toHaveBeenCalledWith('linkedin');
    expect(screen.getByText('or with your email')).toBeInTheDocument();
  });

  it('keeps the full name and waits while the form is busy (WCAG 4.1.2)', async () => {
    const onProvider = vi.fn();
    render(
      <SignUpForm
        labels={copy.signUp}
        providers={['google', 'github', 'linkedin']}
        socialLabels={copy.social}
        onProvider={onProvider}
        onSubmit={vi.fn()}
        pending
      />,
    );
    const google = screen.getByRole('button', { name: 'Continue with Google' });
    expect(google).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(google);
    expect(onProvider).not.toHaveBeenCalled();
  });

  it('renders nothing without providers', () => {
    render(
      <SignInForm
        labels={copy.signIn}
        socialLabels={copy.social}
        onProvider={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.queryByText('or with your email')).toBeNull();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <SocialSignIn
        labels={copy.social}
        providers={['google']}
        onProvider={vi.fn()}
        ref={ref}
        className="extra"
        data-testid="root"
      />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
