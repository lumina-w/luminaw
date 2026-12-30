import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Heading } from '@/components/atoms/heading';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Heading', () => {
  it.each([
    [1, 'display-sm'],
    [2, 'heading-xl'],
    [3, 'heading-md'],
    [4, 'heading-sm'],
    [5, 'heading-xs'],
    [6, 'heading-xs'],
  ] as const)(
    'is a native heading of level %s with its style (WCAG 1.3.1, 2.4.6)',
    (level, style) => {
      render(<Heading level={level}>Services</Heading>);
      const heading = screen.getByRole('heading', { level, name: 'Services' });
      expect(heading.tagName).toBe(`H${level}`);
      expect(heading).toHaveClass(`w-text--${style}`, 'w-tone--primary');
    },
  );

  it('takes another look and keeps its level', () => {
    render(
      <Heading className="mt-2" id="hero" level={1} tone="accent" variant="display-2xl">
        Hero
      </Heading>,
    );
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveClass('w-text--display-2xl', 'w-tone--accent', 'mt-2');
    expect(heading).toHaveAttribute('id', 'hero');
  });

  it('keeps its text at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['text-primary', 'text-secondary'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
