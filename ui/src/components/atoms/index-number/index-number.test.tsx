import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IndexNumber } from '@/components/atoms/index-number';
import { modes, pairContrast } from '@/tokens/contrast';

describe('IndexNumber', () => {
  it('shows the position with two digits, as text', () => {
    render(
      <>
        <IndexNumber value={3} />
        <IndexNumber value={12} />
      </>,
    );
    expect(screen.getByText('03')).toBeVisible();
    expect(screen.getByText('12')).toBeVisible();
  });

  it('names its tone, so a parent can tell what is ahead', () => {
    render(<IndexNumber tone="muted" value={3} />);
    expect(screen.getByText('03')).toHaveAttribute('data-tone', 'muted');
    expect(screen.getByText('03')).toHaveClass('text-fg-muted', 'tabular-nums');
  });

  it('keeps both tones at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['text-accent', 'text-secondary'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
