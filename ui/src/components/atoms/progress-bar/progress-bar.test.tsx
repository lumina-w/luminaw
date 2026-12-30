import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressBar } from '@/components/atoms/progress-bar';
import { modes, pairContrast } from '@/tokens/contrast';

describe('ProgressBar', () => {
  it('is a named progressbar with its value (WCAG 1.1.1, 4.1.2)', () => {
    render(<ProgressBar label="Reading progress" value={40.4} />);
    const bar = screen.getByRole('progressbar', { name: 'Reading progress' });
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(bar.firstElementChild).toHaveStyle({ width: '40.4%' });
  });

  it.each([
    [140, '100'],
    [-5, '0'],
    [Number.NaN, '0'],
  ])('keeps %s inside its range', (value, now) => {
    render(<ProgressBar label="Progress" value={value} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', now);
  });

  it('counts in another unit and says it in words', () => {
    render(<ProgressBar label="Setup" max={8} value={2} valueText="2 of 8 steps" />);
    const bar = screen.getByRole('progressbar', { name: 'Setup' });
    expect(bar).toHaveAttribute('aria-valuemax', '8');
    expect(bar).toHaveAttribute('aria-valuetext', '2 of 8 steps');
    expect(bar.firstElementChild).toHaveStyle({ width: '25%' });
  });

  it('keeps its fill at 3:1 in both themes (WCAG 1.4.11)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['accent'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(3);
  });
});
