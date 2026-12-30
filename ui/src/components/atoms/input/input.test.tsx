import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Input } from '@/components/atoms/input';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Input', () => {
  it('is a text field with its native attributes (WCAG 1.3.5, 2.1.1, 4.1.2)', async () => {
    const onChange = vi.fn();
    render(<Input aria-label="Email" autoComplete="email" onChange={onChange} type="email" />);
    const field = screen.getByRole('textbox', { name: 'Email' });
    expect(field).toHaveAttribute('type', 'email');
    expect(field).toHaveAttribute('autocomplete', 'email');
    expect(field).not.toHaveAttribute('aria-invalid');
    await userEvent.tab();
    await userEvent.keyboard('ana');
    expect(field).toHaveValue('ana');
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it('is marked as invalid and described by its error (WCAG 3.3.1)', () => {
    render(
      <>
        <Input aria-describedby="error" aria-label="Email" invalid />
        <p id="error">Enter a valid email.</p>
      </>,
    );
    const field = screen.getByRole('textbox');
    expect(field).toHaveAttribute('aria-invalid', 'true');
    expect(field).toHaveAccessibleDescription('Enter a valid email.');
    expect(field.closest('[data-field]')).toHaveClass('border-danger');
  });

  it('shows and hides a password with one button that keeps its name', async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Password" revealLabel="Show password" type="password" />);
    const field = screen.getByLabelText('Password');
    const reveal = screen.getByRole('button', { name: 'Show password' });
    expect(field).toHaveAttribute('type', 'password');
    await user.click(reveal);
    expect(field).toHaveAttribute('type', 'text');
    expect(reveal).toHaveAttribute('aria-pressed', 'true');
    await user.click(reveal);
    expect(field).toHaveAttribute('type', 'password');
  });

  it('draws the focus outline around the whole field (WCAG 2.4.7)', () => {
    render(<Input aria-label="Email" trailing="COP" />);
    const box = screen.getByRole('textbox').closest('[data-field]');
    expect(box).toHaveClass('has-[input:focus-visible]:outline-focus');
    expect(box).toHaveTextContent('COP');
  });

  it('says why a read-only value cannot change', () => {
    render(<Input aria-label="Email" readOnly readOnlyReason="Only the owner changes it" />);
    const field = screen.getByRole('textbox');
    expect(field).toHaveAttribute('readonly');
    expect(field).not.toHaveAttribute('aria-disabled');
    expect(field).toHaveAccessibleDescription('Only the owner changes it');
  });

  it('keeps the focus and its value and says why while it is disabled (WCAG 1.4.13)', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Input
        aria-label="Email"
        defaultValue="ana"
        disabled
        disabledReason="Set by your account"
        onChange={onChange}
      />,
    );
    const field = screen.getByRole('textbox');
    expect(field).toHaveAttribute('aria-disabled', 'true');
    expect(field).toHaveAccessibleDescription('Set by your account');
    await user.tab();
    expect(field).toHaveFocus();
    expect(
      await screen.findByText('Set by your account', { selector: '[data-side]' }),
    ).toBeVisible();
    await user.keyboard('{Escape}');
    expect(screen.queryByText('Set by your account', { selector: '[data-side]' })).toBeNull();
    await user.keyboard('x');
    expect(onChange).not.toHaveBeenCalled();
    expect(field).toHaveValue('ana');
  });

  it('keeps its text at 4.5:1 and its border at 3:1 in both themes (WCAG 1.4.3, 1.4.11)', () => {
    for (const mode of modes) {
      for (const foreground of ['text-primary', 'text-secondary'] as const)
        for (const background of ['bg-input', 'bg-subtle'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
      for (const foreground of ['border-strong', 'status-danger'] as const)
        for (const background of ['bg-canvas', 'bg-surface'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(3);
    }
  });
});
