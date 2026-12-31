'use client';

import { useId, useMemo, useState, type HTMLAttributes, type Ref } from 'react';
import { Select } from '@/components/atoms/select';
import { VisuallyHidden } from '@/components/atoms/visually-hidden/visually-hidden';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';

export type TimeInputLabels = {
  /** Name of the hour list ("Hour"). */
  hour: string;
  /** Name of the minute list ("Minutes"). */
  minute: string;
};

export type TimeInputProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'defaultValue' | 'onChange'
> &
  DisabledState & {
    /** Extra classes for layout, such as a width; never a colour or a size. */
    className?: string;
    /** The first time shown when the component keeps its own state, `HH:MM`. */
    defaultValue?: string;
    /** Error state; also set `aria-describedby` to the ErrorText id. */
    invalid?: boolean;
    /** The names of the two lists, in the language of the product. */
    labels: TimeInputLabels;
    /** BCP 47 locale for the hours ("es-CO" shows 2 p. m., "en-GB" shows 14). */
    locale: string;
    /** Submits the time with a form through a hidden input. */
    name?: string;
    /** Called with `HH:MM` in 24 hours when either list changes. */
    onValueChange?: (value: string) => void;
    /** The group around both lists. */
    ref?: Ref<HTMLDivElement>;
    /** Announces that a time is required; validate the value when the form is submitted. */
    required?: boolean;
    /** Minutes between the options of the minute list. */
    step?: 5 | 10 | 15 | 30;
    /** `HH:MM` in 24 hours, or an empty string for no time. */
    value?: string;
  };

const pad = (amount: number) => String(amount).padStart(2, '0');

/** The two halves of `HH:MM`, or empty strings when it is not a time. */
function split(value: string | undefined): [hour: string, minute: string] {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value ?? '');
  return match ? [match[1]!, match[2]!] : ['', ''];
}

/**
 * A time of day chosen from two lists, hours and minutes; never the browser's own picker. Inside a
 * Field, pass the field's label in `aria-label` too, so both lists carry it.
 */
export function TimeInput({
  'aria-describedby': describedBy,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  className,
  defaultValue,
  disabled,
  disabledReason,
  id,
  invalid,
  labels,
  locale,
  name,
  onValueChange,
  required,
  step = 5,
  value,
  ...props
}: TimeInputProps) {
  const autoId = useId();
  const [internal, setInternal] = useState(defaultValue ?? '');
  const current = value !== undefined ? value : internal;
  const [hour, minute] = split(current);

  const hours = useMemo(() => {
    const format = new Intl.DateTimeFormat(locale, { hour: 'numeric', timeZone: 'UTC' });
    return Array.from({ length: 24 }, (_, index) => ({
      value: pad(index),
      label: format.format(new Date(Date.UTC(2000, 0, 1, index))),
    }));
  }, [locale]);
  // A stored minute off the step stays in the list, so opening a record never changes its time.
  const minutes = useMemo(() => {
    const list = Array.from({ length: 60 / step }, (_, index) => pad(index * step));
    if (minute && !list.includes(minute)) list.push(minute);
    return list.sort().map((option) => ({ value: option, label: option }));
  }, [minute, step]);

  const change = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };
  const state: DisabledState = disabled ? { disabled, disabledReason } : { disabled: false };
  const shared = {
    ...state,
    'aria-describedby': describedBy,
    emptyText: '',
    invalid,
    placeholder: '--',
    required,
  };
  // Each list is named by the field and by its own part: "Meeting time, Hour".
  const names = (part: 'hour' | 'minute') =>
    labelledBy
      ? { 'aria-labelledby': `${labelledBy} ${autoId}-${part}` }
      : { 'aria-label': [label, labels[part]].filter(Boolean).join(', ') };

  return (
    <div
      {...props}
      aria-label={label}
      aria-labelledby={labelledBy}
      className={cn('flex w-full min-w-0 items-center gap-(--w-gap-xs)', className)}
      role="group"
    >
      {labelledBy && (
        <>
          <VisuallyHidden id={`${autoId}-hour`}>{labels.hour}</VisuallyHidden>
          <VisuallyHidden id={`${autoId}-minute`}>{labels.minute}</VisuallyHidden>
        </>
      )}
      <Select
        {...shared}
        {...names('hour')}
        className="min-w-0 flex-1"
        id={id}
        onValueChange={(next) => change(`${next}:${minute || '00'}`)}
        options={hours}
        value={hour}
      />
      <span aria-hidden="true" className="text-fg-muted">
        :
      </span>
      <Select
        {...shared}
        {...names('minute')}
        className="min-w-0 flex-1"
        onValueChange={(next) => change(`${hour || '00'}:${next}`)}
        options={minutes}
        value={minute}
      />
      {name && <input disabled={disabled} name={name} type="hidden" value={current} />}
    </div>
  );
}
