import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Chip } from '@/components/atoms/chip';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Chip', () => {
  it('is text and never a control', () => {
    render(<Chip>React</Chip>);
    expect(screen.getByText('React')).toHaveTextContent(/^React$/);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('reads the counter after the text, also when it is zero', () => {
    render(
      <>
        <Chip count={8}>Astro</Chip>
        <Chip count={0}>Vue</Chip>
      </>,
    );
    expect(screen.getByText('Astro')).toHaveTextContent('Astro 8');
    expect(screen.getByText('Vue')).toHaveTextContent('Vue 0');
  });

  it('keeps the text and the counter at 4.5:1, in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['text-primary', 'text-secondary'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
