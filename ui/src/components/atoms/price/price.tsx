import type { HTMLAttributes, Ref } from 'react';
import { cn } from '@/lib/cn';

export type Currency = 'COP' | 'USD';

export interface PriceProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  ref?: Ref<HTMLSpanElement>;
  amount: number;
  currency: Currency;
  /** Decides separators and symbol placement; defaults to the currency's own market. */
  locale?: string;
  /** Billing period after the amount ("/ month"). */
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

/** Amount with its currency code, so COP and USD are never confused. */
export function Price({ amount, currency, locale, period, className, ...props }: PriceProps) {
  return (
    <span {...props} className={cn('w-price', className)} data-currency={currency}>
      <span className="w-price__amount">{formatPrice(amount, currency, locale)}</span>{' '}
      <span className="w-price__currency">{currency}</span>
      {period && (
        <>
          {' '}
          <span className="w-price__period">{period}</span>
        </>
      )}
    </span>
  );
}
