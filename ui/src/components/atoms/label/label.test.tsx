import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Label } from '@/components/atoms/label';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Label', () => {
  it('names its field and moves the focus to it (WCAG 1.3.1, 2.4.6, 3.3.2)', async () => {
    render(
      <>
        <Label htmlFor="email">Email</Label>
        <input id="email" />
      </>,
    );
    const field = screen.getByRole('textbox', { name: 'Email' });
    await userEvent.click(screen.getByText('Email'));
    expect(field).toHaveFocus();
  });

  it('hides the asterisk, since the field itself says it is required', () => {
    render(
      <>
        <Label htmlFor="email" optionalText="Optional" required>
          Email
        </Label>
        <input id="email" required />
      </>,
    );
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByText('(Optional)')).toBeNull();
    expect(screen.getByRole('textbox')).toHaveAccessibleName('Email');
  });

  it('reads the optional word as part of the name', () => {
    render(
      <>
        <Label htmlFor="company" optionalText="Optional">
          Company
        </Label>
        <input id="company" />
      </>,
    );
    expect(screen.getByRole('textbox', { name: 'Company (Optional)' })).toBeVisible();
  });

  it('keeps every part at 4.5:1 in both themes, disabled too (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['text-primary', 'text-secondary', 'status-danger'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
