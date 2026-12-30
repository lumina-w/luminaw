import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export type Currency = 'COP' | 'USD';

export interface PriceProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** The amount in the currency, not in cents. */
  amount: number;
  /** The currency code, always visible, so COP and USD are never confused. */
  currency: Currency;
  /** Decides separators and symbol; the market of the currency by default. */
  locale?: string;
  /** The billing period after the amount (/ month), in the product's language. */
  period?: string;
}

const defaultLocale: Record<Currency, string> = { COP: 'es-CO', USD: 'en-US' };

export function formatPrice(amount: number, currency: Currency, locale?: string): string {
  return new Intl.NumberFormat(locale ?? defaultLocale[currency], {
    style: 'currency',
    currency,
    currencyDisplay: 'symbol',
    maximumFractionDigits: currency === 'COP' ? 0 : 2,
    minimumFractionDigits: 0,
  }).format(amount);
}

const detailClasses = 'text-[length:0.7em] font-(weight:--w-weight-emphasis) text-fg-muted';

export function Price({ amount, className, currency, locale, period, ...props }: PriceProps) {
  return (
    <span
      {...props}
      data-currency={currency}
      className={cn('whitespace-nowrap tabular-nums', className)}
    >
      <span>{formatPrice(amount, currency, locale)}</span>{' '}
      <span className={detailClasses}>{currency}</span>
      {period && (
        <>
          {' '}
          <span className={detailClasses}>{period}</span>
        </>
      )}
    </span>
  );
}
