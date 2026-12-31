import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Money, convertMoney, decimalsOf, formatMoney } from '@/components/molecules/money';

describe('formatMoney', () => {
  it('writes the amount as people do in each place', () => {
    expect(formatMoney({ amount: 1250000, currency: 'COP' }, 'es-CO')).toMatch(/1\.250\.000/);
    expect(formatMoney({ amount: 12.5, currency: 'USD' }, 'en-US')).toBe('$12.50');
    expect(decimalsOf('JPY')).toBe(0);
    expect(convertMoney({ amount: 2, currency: 'USD' }, 4000, 'COP')).toEqual({
      amount: 8000,
      currency: 'COP',
    });
  });
});

describe('Money', () => {
  it('writes the code of the currency and what it is worth in another (WCAG 1.3.1)', () => {
    const { container } = render(
      <Money
        amount={10}
        className="mt-2"
        currency="USD"
        equivalent={{ amount: 40000, currency: 'COP' }}
        locale="en-US"
      />,
    );
    expect(container.firstElementChild).toHaveClass('mt-2');
    expect(container.firstElementChild).toHaveAttribute('data-money', '');
    expect(screen.getByText('USD')).toBeInTheDocument();
    expect(screen.getByText(/≈ .*40,000 COP/)).toBeInTheDocument();
  });

  it('keeps the minus sign of an expense, and the colour only repeats it (WCAG 1.4.1)', () => {
    const { container, rerender } = render(
      <Money amount={-5} currency="USD" locale="en-US" signed />,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveAttribute('data-money', 'negative');
    expect(root).toHaveTextContent('-$5.00 USD');
    rerender(<Money amount={5} currency="USD" locale="en-US" signed />);
    expect(root).toHaveAttribute('data-money', 'positive');
    rerender(<Money amount={0} currency="USD" locale="en-US" signed />);
    expect(root).toHaveAttribute('data-money', '');
  });
});
