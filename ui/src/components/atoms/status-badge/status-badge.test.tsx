import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatusBadge, type StatusTone } from '@/components/atoms/status-badge';
import { modes, pairContrast } from '@/tokens/contrast';

describe('StatusBadge', () => {
  it('says the state in words, with a hidden dot (WCAG 1.1.1, 1.4.1)', () => {
    render(<StatusBadge>Live</StatusBadge>);
    const badge = screen.getByText('Live');
    expect(badge).toHaveTextContent(/^Live$/);
    expect(badge.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('is success by default and takes one class per tone', () => {
    const classes: Record<StatusTone, string> = {
      danger: 'text-danger',
      info: 'text-info',
      neutral: 'text-fg-muted',
      success: 'text-success',
      warning: 'text-warning',
    };
    render(<StatusBadge>Default</StatusBadge>);
    expect(screen.getByText('Default')).toHaveClass(classes.success);
    for (const [tone, className] of Object.entries(classes)) {
      render(<StatusBadge tone={tone as StatusTone}>{tone}</StatusBadge>);
      expect(screen.getByText(tone)).toHaveClass(className);
    }
  });

  it('keeps every tone at 4.5:1 on its fill, in both themes (WCAG 1.4.3)', () => {
    const pairs = [
      ['status-success', 'status-success-subtle'],
      ['status-info', 'status-info-subtle'],
      ['status-warning', 'status-warning-subtle'],
      ['status-danger', 'status-danger-subtle'],
      ['text-secondary', 'bg-subtle'],
    ] as const;
    for (const mode of modes)
      for (const [foreground, background] of pairs)
        expect(
          pairContrast({ foreground, background }, mode),
          `${foreground} in ${mode}`,
        ).toBeGreaterThanOrEqual(4.5);
  });
});
