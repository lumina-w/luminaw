import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ErrorText } from '@/components/atoms/error-text';
import { modes, pairContrast } from '@/tokens/contrast';

describe('ErrorText', () => {
  it('describes its field and is announced when it appears (WCAG 1.3.1, 3.3.1, 4.1.3)', () => {
    render(
      <>
        <input aria-describedby="error" aria-label="Email" />
        <ErrorText id="error">Enter a valid email.</ErrorText>
      </>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email.');
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Enter a valid email.');
  });

  it('carries an icon, so the error is not told only by its colour (WCAG 1.1.1, 1.4.1)', () => {
    const { container } = render(<ErrorText id="error">Enter a valid email.</ErrorText>);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('keeps its text at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['status-danger'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
