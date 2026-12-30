import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HelperText } from '@/components/atoms/helper-text';
import { modes, pairContrast } from '@/tokens/contrast';

describe('HelperText', () => {
  it('describes its field (WCAG 1.3.1, 3.3.2)', () => {
    render(
      <>
        <input aria-describedby="help" aria-label="Email" />
        <HelperText id="help">We reply within one day.</HelperText>
      </>,
    );
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('We reply within one day.');
  });

  it('keeps its text at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['text-secondary'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
