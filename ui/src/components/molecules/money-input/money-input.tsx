'use client';

import { type ChangeEvent, useState } from 'react';
import { Input, type InputProps } from '@/components/atoms/input/input';
import { Select } from '@/components/atoms/select/select';
import { Text } from '@/components/atoms/text/text';
import { convertMoney, decimalsOf, formatMoney } from '@/components/molecules/money/money';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';

export interface MoneyConversion {
  /** The code of the other currency. */
  currency: string;
  /** Where the rate comes from, such as "rate of today". */
  note?: string;
  /** How many units of the other currency one unit is worth. */
  rate: number;
}

export type MoneyInputProps = Omit<
  InputProps,
  | 'autoComplete'
  | 'defaultValue'
  | 'disabled'
  | 'disabledReason'
  | 'inputMode'
  | 'onChange'
  | 'type'
  | 'value'
> &
  DisabledState & {
    /** Shows under the field what the amount is worth in another currency. */
    conversion?: MoneyConversion;
    /** The currencies to choose from; with one or none, the code is only text. */
    currencies?: readonly string[];
    /** The code of the currency: COP, USD. */
    currency: string;
    /** The name of the list of currencies; the visible label is that of the amount. */
    currencyLabel?: string;
    /** The language and the country that set the format: es-CO, en-US. */
    locale: string;
    /** Called when the person picks another currency. */
    onCurrencyChange?: (currency: string) => void;
    /** Called with the number as the person types, or with nothing when the field is empty. */
    onValueChange?: (value: number | undefined) => void;
    /** The amount as a number; nothing while the field is empty. */
    value?: number;
  };

function separatorsOf(locale: string) {
  const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
  const find = (type: string) => parts.find((part) => part.type === type)!.value;
  return { decimal: find('decimal'), group: find('group') };
}

/** Reads what a person wrote in a place (1.250.000,5 in es-CO) as a number. */
export function parseMoney(text: string, locale: string): number | undefined {
  const { decimal, group } = separatorsOf(locale);
  const clean = text
    .split(group)
    .join('')
    .replace(decimal, '.')
    .replace(/[^\d.-]/g, '');
  if (!/\d/.test(clean)) return undefined;
  const value = Number(clean);
  return Number.isFinite(value) ? value : undefined;
}

function written(value: number | undefined, locale: string, currency: string) {
  if (value === undefined) return '';
  const decimals = decimalsOf(currency);
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/** A field for an amount. The person types freely and the number takes its format on leaving. */
export function MoneyInput({
  className,
  conversion,
  currencies,
  currency,
  currencyLabel,
  disabled,
  disabledReason,
  locale,
  onBlur,
  onCurrencyChange,
  onValueChange,
  value,
  ...props
}: MoneyInputProps) {
  // What the person is typing; the formatted number the rest of the time.
  const [text, setText] = useState<string>();
  const converted =
    conversion && value !== undefined
      ? convertMoney({ amount: value, currency }, conversion.rate, conversion.currency)
      : undefined;

  return (
    <div data-money-input="" className={cn('grid min-w-0 gap-1', className)}>
      <div className="flex items-stretch gap-2">
        {currencies && currencies.length > 1 ? (
          <Select
            aria-label={currencyLabel}
            className="w-auto min-w-0 flex-none"
            disabled={disabled ?? false}
            disabledReason={disabledReason ?? ''}
            emptyText=""
            onValueChange={onCurrencyChange}
            options={currencies.map((code) => ({ value: code, label: code }))}
            value={currency}
          />
        ) : (
          <span
            data-money-code=""
            className="inline-grid place-items-center rounded-control border border-border bg-subtle px-3 font-mono text-(length:--w-font-label-sm-size) text-fg-muted"
          >
            {currency}
          </span>
        )}
        <Input
          {...props}
          autoComplete="off"
          className="min-w-0 tabular-nums"
          disabled={disabled ?? false}
          disabledReason={disabledReason ?? ''}
          inputMode="decimal"
          onBlur={(event) => {
            setText(undefined);
            onBlur?.(event);
          }}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            setText(event.target.value);
            onValueChange?.(parseMoney(event.target.value, locale));
          }}
          value={text ?? written(value, locale, currency)}
        />
      </div>
      {converted && (
        <Text variant="caption" tone="secondary" aria-live="polite">
          ≈ {formatMoney(converted, locale)} {converted.currency}
          {conversion?.note && ` · ${conversion.note}`}
        </Text>
      )}
    </div>
  );
}
