import type { ComponentProps } from 'react';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface MoneyAmount {
  /** The number, with no format. */
  amount: number;
  /** The code of the currency: COP, USD. */
  currency: string;
}

export interface MoneyProps extends Omit<ComponentProps<'span'>, 'children'>, MoneyAmount {
  /** The same amount in another currency, smaller and under it. */
  equivalent?: MoneyAmount;
  /** What goes before the equivalent. */
  equivalentPrefix?: string;
  /** The language and the country that set the format: es-CO, en-US. */
  locale: string;
  /** Colours what comes in green and what goes out red. */
  signed?: boolean;
}

/** The currencies people write with no decimals. */
const wholeCurrencies: readonly string[] = ['CLP', 'COP', 'JPY'];

/** How many decimals people write in a currency. */
export function decimalsOf(currency: string): number {
  return wholeCurrencies.includes(currency) ? 0 : 2;
}

/** Writes an amount in its currency as people do in a place: $ 1.250.000 in es-CO. */
export function formatMoney({ amount, currency }: MoneyAmount, locale: string): string {
  const decimals = decimalsOf(currency);
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    currencyDisplay: 'symbol',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

/** Converts an amount: one unit of its currency is `rate` units of `to`. */
export function convertMoney(value: MoneyAmount, rate: number, to: string): MoneyAmount {
  return { amount: value.amount * rate, currency: to };
}

function toneOf(amount: number, signed: boolean) {
  if (!signed || amount === 0) return undefined;
  return amount < 0 ? 'negative' : 'positive';
}

/** An amount with its currency and, when it helps, what it is worth in another one. */
export function Money({
  amount,
  className,
  currency,
  equivalent,
  equivalentPrefix = '≈',
  locale,
  signed = false,
  ...props
}: MoneyProps) {
  const tone = toneOf(amount, signed);
  return (
    <span
      data-money={tone ?? ''}
      className={cn('inline-grid gap-0.5 tabular-nums', className)}
      {...props}
    >
      <span
        className={cn(tone === 'positive' && 'text-success', tone === 'negative' && 'text-danger')}
      >
        {formatMoney({ amount, currency }, locale)}{' '}
        <span className="text-(length:--w-font-caption-size) text-fg-muted">{currency}</span>
      </span>
      {equivalent && (
        <Text asChild variant="caption" tone="secondary">
          <span>
            {equivalentPrefix} {formatMoney(equivalent, locale)} {equivalent.currency}
          </span>
        </Text>
      )}
    </span>
  );
}
