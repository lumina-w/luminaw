import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MoneyInput, parseMoney } from '@/components/molecules/money-input';

describe('parseMoney', () => {
  it('reads the separators of each place', () => {
    expect(parseMoney('1.250.000,5', 'es-CO')).toBe(1250000.5);
    expect(parseMoney('1,200.5', 'en-US')).toBe(1200.5);
    expect(parseMoney('-', 'en-US')).toBeUndefined();
    expect(parseMoney('', 'es-CO')).toBeUndefined();
    expect(parseMoney('1-2', 'en-US')).toBeUndefined();
  });
});

describe('MoneyInput', () => {
  it('gives the number while the person types and its format on leaving (WCAG 1.3.1, 3.3.2)', async () => {
    const onValueChange = vi.fn();
    const onBlur = vi.fn();
    render(
      <MoneyInput
        aria-label="Amount"
        className="mt-2"
        currency="USD"
        locale="en-US"
        onBlur={onBlur}
        onValueChange={onValueChange}
        value={10}
      />,
    );
    const input = screen.getByRole('textbox', { name: 'Amount' });
    expect(document.querySelector('[data-money-input]')).toHaveClass('mt-2');
    expect(document.querySelector('[data-money-code]')).toHaveTextContent('USD');
    expect(input).toHaveValue('10.00');
    await userEvent.clear(input);
    expect(onValueChange).toHaveBeenLastCalledWith(undefined);
    await userEvent.type(input, '1,200.5');
    expect(onValueChange).toHaveBeenLastCalledWith(1200.5);
    expect(input).toHaveValue('1,200.5');
    await userEvent.tab();
    expect(onBlur).toHaveBeenCalledOnce();
    expect(input).toHaveValue('10.00');
  });

  it('works with no handlers and no amount', async () => {
    render(<MoneyInput aria-label="Amount" currency="COP" locale="es-CO" />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveValue('');
    await userEvent.type(input, '5');
    await userEvent.tab();
    expect(input).toHaveValue('');
  });

  it('says what it is worth in another currency (WCAG 4.1.3)', () => {
    const { rerender } = render(
      <MoneyInput
        aria-label="Amount"
        conversion={{ currency: 'COP', note: 'rate of today', rate: 4000 }}
        currency="USD"
        locale="en-US"
        value={10}
      />,
    );
    const text = screen.getByText(/40,000 COP · rate of today/);
    expect(text).toHaveAttribute('aria-live', 'polite');
    rerender(
      <MoneyInput
        aria-label="Amount"
        conversion={{ currency: 'COP', rate: 4000 }}
        currency="USD"
        locale="en-US"
        value={10}
      />,
    );
    expect(text).not.toHaveTextContent('rate');
    rerender(
      <MoneyInput
        aria-label="Amount"
        conversion={{ currency: 'COP', rate: 4000 }}
        currency="USD"
        locale="en-US"
      />,
    );
    expect(text).not.toBeInTheDocument();
  });

  it('lets the person pick the currency, and says why it is locked (WCAG 4.1.2)', () => {
    const { rerender } = render(
      <MoneyInput
        aria-label="Amount"
        currencies={['COP', 'USD']}
        currency="COP"
        currencyLabel="Currency"
        locale="es-CO"
      />,
    );
    expect(screen.getByRole('combobox', { name: 'Currency' })).toHaveTextContent('COP');
    rerender(
      <MoneyInput
        aria-label="Amount"
        currencies={['COP']}
        currency="COP"
        disabled
        disabledReason="Paid"
        locale="es-CO"
      />,
    );
    expect(screen.queryByRole('combobox')).toBeNull();
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Paid');
  });
});
