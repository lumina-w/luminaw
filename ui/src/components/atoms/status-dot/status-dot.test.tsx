import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { StatusTone } from '@/components/atoms/status-badge';
import { StatusDot } from '@/components/atoms/status-dot';
import { modes, pairContrast } from '@/tokens/contrast';

describe('StatusDot', () => {
  it('says the state in words, with a hidden dot (WCAG 1.1.1, 1.4.1)', () => {
    render(<StatusDot tone="warning">Paused</StatusDot>);
    const status = screen.getByText('Paused');
    expect(status.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(status.firstElementChild).toHaveClass('bg-warning', 'size-(--w-size-status-dot)');
  });

  it('is a success dot by default, also with no words', () => {
    const { container } = render(<StatusDot size="lg" />);
    expect(container.firstElementChild?.firstElementChild).toHaveClass(
      'bg-success',
      'size-(--w-size-status-dot-lg)',
    );
    expect(container).toHaveTextContent('');
  });

  it('takes one colour per tone', () => {
    const tones: StatusTone[] = ['success', 'info', 'warning', 'danger', 'neutral'];
    const seen = tones.map((tone) => {
      const { container } = render(<StatusDot tone={tone} />);
      return container.firstElementChild?.firstElementChild?.className;
    });
    expect(new Set(seen).size).toBe(tones.length);
  });

  it('keeps every dot at 3:1 and its words at 4.5:1 (WCAG 1.4.3, 1.4.11)', () => {
    const dots = [
      'status-success',
      'status-info',
      'status-warning',
      'status-danger',
      'text-secondary',
    ] as const;
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const) {
        for (const foreground of dots)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(3);
        expect(
          pairContrast({ foreground: 'text-primary', background }, mode),
        ).toBeGreaterThanOrEqual(4.5);
      }
  });
});
