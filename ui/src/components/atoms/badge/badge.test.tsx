import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from '@/components/atoms/badge';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Badge', () => {
  it('is text, solid by default, with one class per variant', () => {
    render(
      <>
        <Badge>New</Badge>
        <Badge variant="outline">Design</Badge>
        <Badge variant="subtle">Beta</Badge>
      </>,
    );
    expect(screen.getByText('New')).toHaveClass('bg-action', 'text-on-action');
    expect(screen.getByText('Design')).toHaveClass('border-link', 'text-link');
    expect(screen.getByText('Beta')).toHaveClass('bg-accent-subtle', 'text-link');
  });

  it('keeps every variant at 4.5:1, in both themes (WCAG 1.4.3)', () => {
    const pairs = [
      ['text-on-action', 'action-primary'],
      ['text-link', 'bg-canvas'],
      ['text-link', 'bg-surface'],
      ['text-link', 'accent-subtle'],
    ] as const;
    for (const mode of modes)
      for (const [foreground, background] of pairs)
        expect(
          pairContrast({ foreground, background }, mode),
          `${foreground} on ${background} in ${mode}`,
        ).toBeGreaterThanOrEqual(4.5);
  });
});
