import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { formatPrice, Price } from '@/components/atoms/price';
import { modes, pairContrast } from '@/tokens/contrast';

describe('formatPrice', () => {
  it('writes COP with no decimals and USD with its own, in the locale asked for', () => {
    expect(formatPrice(1500000, 'COP')).toMatch(/1\.500\.000/);
    expect(formatPrice(49.5, 'USD')).toBe('$49.5');
    expect(formatPrice(1200, 'USD', 'es-CO')).toMatch(/1\.200/);
  });
});

describe('Price', () => {
  it('always shows the currency code, and the period when there is one', () => {
    const { container, rerender } = render(<Price amount={49} currency="USD" period="/ month" />);
    expect(container).toHaveTextContent('$49 USD / month');
    rerender(<Price amount={10} currency="COP" />);
    expect(screen.getByText('COP')).toBeVisible();
    expect(container.firstElementChild).toHaveAttribute('data-currency', 'COP');
  });

  it('follows the size of the text around it (WCAG 1.4.4)', () => {
    render(<Price amount={10} currency="COP" />);
    expect(screen.getByText('COP')).toHaveClass('text-[length:0.7em]');
  });

  it('keeps the amount and the code at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      for (const background of ['bg-canvas', 'bg-surface'] as const)
        for (const foreground of ['text-primary', 'text-secondary'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
  });
});
