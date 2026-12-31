'use client';

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type Ref,
} from 'react';
import { cn } from '@/lib/cn';
import { fieldClasses } from '@/lib/control-classes';
import { mergeRefs } from '@/lib/merge-refs';
import type { DisabledState } from '@/lib/disabled';
import { Icon } from '@/components/atoms/icon/icon';
import { IconButton } from '@/components/atoms/icon-button';
import { DisabledReason, useDisabledHint } from '@/lib/disabled-reason';
import { TimeInput, type TimeInputLabels } from '@/components/molecules/time-input';

export type DateInputLabels = {
  /** Name of the button that opens the calendar ("Choose date"). */
  open: string;
  previousMonth: string;
  nextMonth: string;
};

type DateInputBaseProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'defaultValue' | 'onChange'
> &
  DisabledState & {
    /** Extra classes for layout, such as a width; never a colour or a size. */
    className?: string;
    /** The first value shown when the component keeps its own state. */
    defaultValue?: string;
    /** Error state; also set `aria-describedby` to the ErrorText id. */
    invalid?: boolean;
    /** The names of the calendar controls, in the language of the product. */
    labels: DateInputLabels;
    /** BCP 47 locale for the month, weekday, date and hour text ("es-CO", "en-US"). */
    locale: string;
    /** Latest day that can be chosen, `YYYY-MM-DD`. */
    max?: string;
    /** Earliest day that can be chosen, `YYYY-MM-DD`. */
    min?: string;
    /** Submits the value with a form through a hidden input. */
    name?: string;
    /** Called with the new value, in the format of `value`. */
    onValueChange?: (value: string) => void;
    /** Text shown until a date is chosen. */
    placeholder?: string;
    /** The root `div`. */
    ref?: Ref<HTMLDivElement>;
    /** Announces that a date is required; validate the value when the form is submitted. */
    required?: boolean;
    /** `YYYY-MM-DD`, or `YYYY-MM-DDTHH:MM` with `time`; an empty string for no date. */
    value?: string;
    /** First day of the week: 0 for Sunday, 1 for Monday. */
    weekStartsOn?: 0 | 1;
  };

export type DateInputProps = DateInputBaseProps &
  (
    | {
        /** Adds the hour and minute lists beside the date; the value becomes `YYYY-MM-DDTHH:MM`. */
        time?: false;
        /** The time a newly chosen day takes, `HH:MM`, shown before the day is chosen. */
        defaultTime?: never;
        /** The names of the hour and minute lists; required with `time`. */
        timeLabels?: never;
        /** Minutes between the options of the minute list. */
        timeStep?: never;
      }
    | {
        time: true;
        defaultTime?: string;
        timeLabels: TimeInputLabels;
        timeStep?: 5 | 10 | 15 | 30;
      }
  );

type Day = { year: number; month: number; day: number };

const pad = (n: number) => String(n).padStart(2, '0');
const toIso = ({ year, month, day }: Day) => `${year}-${pad(month + 1)}-${pad(day)}`;

function parse(value: string | undefined): Day | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? '');
  if (!match) return null;
  const date = new Date(Date.UTC(+match[1]!, +match[2]! - 1, +match[3]!));
  if (date.getUTCDate() !== +match[3]!) return null;
  return { year: date.getUTCFullYear(), month: date.getUTCMonth(), day: date.getUTCDate() };
}

function shift(base: Day, days: number): Day {
  const date = new Date(Date.UTC(base.year, base.month, base.day + days));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth(), day: date.getUTCDate() };
}

function shiftMonth(base: Day, months: number): Day {
  const first = new Date(Date.UTC(base.year, base.month + months, 1));
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  return {
    year: first.getUTCFullYear(),
    month: first.getUTCMonth(),
    day: Math.min(base.day, last),
  };
}

const utc = (day: Day) => new Date(Date.UTC(day.year, day.month, day.day));

/**
 * Date field with a styled calendar that opens below it (never the browser's own picker). The
 * calendar fades and slides, and works with arrows (day and week), Page Up and Page Down
 * (month), Home and End (week), Enter, Space and Escape. With `time`, two lists beside the date
 * choose the hour and the minutes.
 */
export function DateInput({
  'aria-describedby': ariaDescribedBy,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  className,
  defaultTime = '09:00',
  defaultValue,
  disabled,
  disabledReason,
  id,
  invalid,
  labels,
  locale,
  max,
  min,
  name,
  onValueChange,
  placeholder,
  ref,
  required,
  time = false,
  timeLabels,
  timeStep,
  value,
  weekStartsOn = 1,
  ...props
}: DateInputProps) {
  const hint = useDisabledHint(disabled, disabledReason, ariaDescribedBy);
  const autoId = useId();
  const controlId = id ?? `${autoId}-control`;
  const panelId = `${autoId}-calendar`;
  const titleId = `${autoId}-title`;
  const [internal, setInternal] = useState(defaultValue ?? '');
  const current = value !== undefined ? value : internal;
  const [currentDate = '', currentTime] = current.split('T');
  const selected = parse(currentDate);
  // The time chosen before the day: it waits here, because the value needs both.
  const [pendingTime, setPendingTime] = useState(defaultTime);
  const timeValue = currentTime ?? pendingTime;
  const lower = parse(min);
  const upper = parse(max);
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState<Day>(() => selected ?? today());
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLTableElement>(null);

  const formats = useMemo(
    () => ({
      value: new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }),
      full: new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' }),
      month: new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }),
      weekday: new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }),
      weekdayLong: new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }),
    }),
    [locale],
  );

  const outside = (day: Day) =>
    (lower !== null && utc(day) < utc(lower)) || (upper !== null && utc(day) > utc(upper));

  const openCalendar = () => {
    setFocus(selected ?? clamp(today()));
    setOpen(true);
  };

  function clamp(day: Day) {
    if (lower && utc(day) < utc(lower)) return lower;
    if (upper && utc(day) > utc(upper)) return upper;
    return day;
  }

  const change = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const chooseTime = (next: string) => {
    setPendingTime(next);
    if (selected) change(`${currentDate}T${next}`);
  };

  const choose = (day: Day) => {
    if (outside(day)) return;
    change(time ? `${toIso(day)}T${timeValue}` : toIso(day));
    setOpen(false);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  useEffect(() => {
    if (open) grid.current?.querySelector<HTMLButtonElement>('[data-focus]')?.focus();
  }, [open, focus]);

  const onDayKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const weekday = (utc(focus).getUTCDay() - weekStartsOn + 7) % 7;
    const moves: Record<string, () => Day> = {
      ArrowLeft: () => shift(focus, -1),
      ArrowRight: () => shift(focus, 1),
      ArrowUp: () => shift(focus, -7),
      ArrowDown: () => shift(focus, 7),
      PageUp: () => shiftMonth(focus, -1),
      PageDown: () => shiftMonth(focus, 1),
      Home: () => shift(focus, -weekday),
      End: () => shift(focus, 6 - weekday),
    };
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      trigger.current?.focus();
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(focus);
      return;
    }
    const move = moves[event.key];
    if (move) {
      event.preventDefault();
      setFocus(clamp(move()));
    }
  };

  const first = { year: focus.year, month: focus.month, day: 1 };
  const lead = (utc(first).getUTCDay() - weekStartsOn + 7) % 7;
  const start = shift(first, -lead);
  const weeks = Array.from({ length: 6 }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => shift(start, week * 7 + day)),
  );
  const todayIso = toIso(today());

  const date = (
    <DisabledReason block persistent id={hint.hint} reason={disabledReason}>
      <div
        {...(time ? undefined : props)}
        className={cn(
          'relative w-full max-w-full min-w-(--w-size-input-min-width)',
          time ? 'min-w-0 flex-1 basis-48' : className,
        )}
        // eslint-disable-next-line react-hooks/refs -- the callback only sets the refs on commit
        ref={time ? root : mergeRefs(root, ref)}
      >
        <button
          aria-controls={panelId}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-invalid={invalid || undefined}
          aria-required={required || undefined}
          className={cn(
            fieldClasses,
            'flex cursor-pointer items-center gap-(--w-gap-xs) px-(--w-inset-field) text-left whitespace-nowrap focus:border-link disabled:cursor-not-allowed disabled:opacity-(--w-opacity-disabled) aria-expanded:border-link',
            invalid && !open && 'border-danger focus:border-danger',
            !selected && 'text-fg-muted',
          )}
          disabled={disabled}
          id={controlId}
          onClick={() => (open ? setOpen(false) : openCalendar())}
          onKeyDown={(event) => {
            if (
              !open &&
              (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ')
            ) {
              event.preventDefault();
              openCalendar();
            }
          }}
          ref={trigger}
          role="combobox"
          type="button"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={hint.describedBy}
        >
          <span className="flex-1 truncate">
            {selected ? formats.value.format(utc(selected)) : placeholder}
          </span>
          <Icon className="text-action" name="calendar-blank" size="sm" label={labels.open} />
        </button>
        <div
          aria-labelledby={titleId}
          aria-modal="false"
          // Out of the layout once closed, so the calendar never makes the page scroll sideways; the
          // discrete transition keeps it there while it fades.
          className="absolute top-full left-0 z-(--w-z-index-overlay) mt-(--w-gap-2xs) box-border w-max max-w-[calc(100vw-2rem)] rounded-control border border-border-strong bg-surface p-(--w-inset-md) font-body text-body-md text-fg shadow-overlay transition-[opacity,translate,display] transition-discrete duration-(--w-duration-base) ease-enter not-data-open:hidden not-data-open:-translate-y-(--w-offset-2xs) not-data-open:opacity-0 not-data-open:ease-exit max-sm:right-0 max-sm:w-auto max-sm:max-w-none starting:data-open:-translate-y-(--w-offset-2xs) starting:data-open:opacity-0"
          data-open={open || undefined}
          id={panelId}
          role="dialog"
        >
          <div className="mb-(--w-gap-xs) flex items-center justify-between gap-(--w-gap-xs)">
            <IconButton
              icon="caret-left"
              aria-label={labels.previousMonth}
              variant="secondary"
              onClick={() => setFocus(shiftMonth(focus, -1))}
            />
            <span
              aria-live="polite"
              className="font-(weight:--w-weight-emphasis) capitalize"
              id={titleId}
            >
              {formats.month.format(utc(first))}
            </span>
            <IconButton
              icon="caret-right"
              aria-label={labels.nextMonth}
              variant="secondary"
              onClick={() => setFocus(shiftMonth(focus, 1))}
            />
          </div>
          <table
            aria-labelledby={titleId}
            className="border-collapse max-sm:w-full max-sm:table-fixed"
            ref={grid}
          >
            <thead>
              <tr>
                {weeks[0]!.map((day) => (
                  <th
                    abbr={formats.weekdayLong.format(utc(day))}
                    className="p-(--w-inset-3xs) text-caption-sm font-(weight:--w-weight-emphasis) text-fg-muted capitalize max-sm:px-0"
                    key={toIso(day)}
                    scope="col"
                  >
                    {formats.weekday.format(utc(day))}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week) => (
                <tr key={toIso(week[0]!)}>
                  {week.map((day) => {
                    const iso = toIso(day);
                    const isFocus = iso === toIso(focus);
                    const isSelected = selected !== null && iso === toIso(selected);
                    const unavailable = outside(day);
                    return (
                      <td className="p-(--w-inset-4xs) text-center max-sm:px-0" key={iso}>
                        <button
                          aria-current={iso === todayIso ? 'date' : undefined}
                          aria-disabled={unavailable || undefined}
                          aria-label={formats.full.format(utc(day))}
                          aria-pressed={isSelected}
                          className={cn(
                            'inline-grid size-(--w-size-form-target) place-items-center rounded-control border border-transparent p-0 font-body text-body-md transition-[background-color,color] duration-(--w-duration-fast) ease-standard aria-[current=date]:border-action max-sm:aspect-square max-sm:h-auto max-sm:w-full max-sm:max-w-(--w-size-form-target)',
                            isSelected
                              ? 'bg-action font-(weight:--w-weight-selected) text-on-action forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none'
                              : 'bg-transparent hover:bg-subtle data-focus:bg-subtle',
                            !isSelected && !unavailable && 'hover:text-link data-focus:text-link',
                            !isSelected && day.month !== focus.month && 'text-fg-muted',
                            unavailable
                              ? 'cursor-not-allowed text-fg-muted opacity-(--w-opacity-disabled)'
                              : 'cursor-pointer',
                          )}
                          data-focus={isFocus || undefined}
                          onClick={() => choose(day)}
                          onKeyDown={onDayKeyDown}
                          tabIndex={open && isFocus ? 0 : -1}
                          type="button"
                        >
                          {day.day}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {name && !time && <input disabled={disabled} name={name} type="hidden" value={current} />}
      </div>
    </DisabledReason>
  );
  if (!time) return date;

  // Date and time wrap onto two lines when the field is narrow.
  return (
    <div
      {...props}
      className={cn('flex w-full min-w-0 flex-wrap items-start gap-(--w-gap-xs)', className)}
      ref={ref}
    >
      {date}
      <TimeInput
        {...(disabled ? { disabled, disabledReason } : { disabled: false })}
        aria-describedby={ariaDescribedBy}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        className="w-auto flex-1 basis-48"
        invalid={invalid}
        labels={timeLabels ?? { hour: '', minute: '' }}
        locale={locale}
        onValueChange={chooseTime}
        required={required}
        step={timeStep}
        value={timeValue}
      />
      {name && <input disabled={disabled} name={name} type="hidden" value={current} />}
    </div>
  );
}

function today(): Day {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth(), day: now.getDate() };
}
