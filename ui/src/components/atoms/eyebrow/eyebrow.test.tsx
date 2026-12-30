import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Eyebrow } from '@/components/atoms/eyebrow';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Eyebrow', () => {
  it('is a span with the text as it is written, capitalised by CSS', () => {
    render(<Eyebrow>About us</Eyebrow>);
    const eyebrow = screen.getByText('About us');
    expect(eyebrow.tagName).toBe('SPAN');
    expect(eyebrow).toHaveClass('uppercase', 'text-link');
  });

  it('gives its style to its child with asChild (WCAG 1.3.1)', () => {
    render(
      <Eyebrow asChild tone="muted">
        <p>Services</p>
      </Eyebrow>,
    );
    const eyebrow = screen.getByText('Services');
    expect(eyebrow.tagName).toBe('P');
    expect(eyebrow).toHaveClass('text-fg-muted');
  });

  it('draws the rule with CSS, so it is not read', () => {
    render(<Eyebrow rule>Services</Eyebrow>);
    expect(screen.getByText('Services')).toHaveClass("before:content-['']");
    expect(screen.getByText('Services')).toHaveTextContent(/^Services$/);
  });

  it('keeps every tone at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['text-link', 'text-secondary'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
