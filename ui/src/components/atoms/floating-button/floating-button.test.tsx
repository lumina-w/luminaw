import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ArrowUp } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { FloatingButton } from '@/components/atoms/floating-button';
import { modes, pairContrast } from '@/tokens/contrast';

describe('FloatingButton', () => {
  it('is a link named by its aria-label, with a hidden icon (WCAG 1.1.1, 2.4.4, 4.1.2)', () => {
    const { container } = render(
      <FloatingButton aria-label="Back to top" href="#top" icon={ArrowUp} target="_self" />,
    );
    const link = screen.getByRole('link', { name: 'Back to top' });
    expect(link).toHaveAttribute('href', '#top');
    expect(link).toHaveAttribute('target', '_self');
    expect(link).not.toHaveAttribute('rel');
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('opens its channel in a new tab with a safe rel', () => {
    render(
      <FloatingButton
        aria-label="WhatsApp"
        href="https://wa.me/1"
        icon="logo-whatsapp"
        target="_blank"
      />,
    );
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
  });

  it('is 56 px wide and keeps a focus outline (WCAG 2.1.1, 2.4.7, 2.5.8)', async () => {
    render(<FloatingButton aria-label="Help" href="/help" icon={ArrowUp} target="_self" />);
    await userEvent.tab();
    const link = screen.getByRole('link', { name: 'Help' });
    expect(link).toHaveFocus();
    expect(link).toHaveClass('size-(--w-size-fab)', 'focus-visible:outline-border-emphasis');
    expect(link.className).not.toMatch(/outline-none|outline-0/);
  });

  it('keeps its icon and its outline at 3:1 in both themes (WCAG 1.4.11)', () => {
    const pairs = [
      ['text-on-action', 'action-primary'],
      ['text-on-action', 'action-primary-hover'],
      ['text-primary', 'bg-surface'],
      ['text-link', 'bg-surface'],
      ['border-strong', 'bg-surface'],
      ['border-emphasis', 'bg-canvas'],
    ] as const;
    for (const mode of modes)
      for (const [foreground, background] of pairs)
        expect(
          pairContrast({ foreground, background }, mode),
          `${foreground} on ${background} in ${mode}`,
        ).toBeGreaterThanOrEqual(3);
  });
});
