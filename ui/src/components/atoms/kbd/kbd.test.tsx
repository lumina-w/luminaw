import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Kbd } from '@/components/atoms/kbd';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Kbd', () => {
  it('is the native element and never a control (WCAG 1.3.1)', () => {
    render(<Kbd title="Escape">Esc</Kbd>);
    const key = screen.getByText('Esc');
    expect(key.tagName).toBe('KBD');
    expect(key).toHaveAttribute('title', 'Escape');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('keeps its text at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      expect(
        pairContrast({ foreground: 'text-primary', background: 'bg-subtle' }, mode),
        mode,
      ).toBeGreaterThanOrEqual(4.5);
  });
});
