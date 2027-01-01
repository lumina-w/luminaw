'use client';

import { type ComponentProps, useId } from 'react';
import { Checkbox } from '@/components/atoms/checkbox/checkbox';
import { ErrorText } from '@/components/atoms/error-text/error-text';
import { HelperText } from '@/components/atoms/helper-text/helper-text';
import { Text } from '@/components/atoms/text/text';
import { VisuallyHidden } from '@/components/atoms/visually-hidden/visually-hidden';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';

export interface CheckboxGroupOption {
  /** The visible text of the option, in the language of the product. */
  label: string;
  /** What `onValueChange` reports and the form sends, unique in the group. */
  value: string;
}

export type CheckboxGroupColumns = 1 | 2;

export type CheckboxGroupProps = Omit<
  ComponentProps<'fieldset'>,
  'children' | 'disabled' | 'name' | 'onChange'
> &
  DisabledState & {
    /** One column, or two when the container is wide enough. */
    columns?: CheckboxGroupColumns;
    /** What is wrong and how to fix it; it takes the place of the hint and marks the group. */
    error?: string;
    /** What the person needs before choosing, in one sentence. */
    hint?: string;
    /** The question the options answer; it names the group. */
    legend: string;
    /** Hides the legend on screen and keeps it as the name, when a title already asks. */
    legendHidden?: boolean;
    /** The name every checkbox sends with the form. */
    name: string;
    /** Called with the checked values, in the order they were checked. */
    onValueChange: (values: string[]) => void;
    /** The options, in order. */
    options: readonly CheckboxGroupOption[];
    /** The checked values. */
    value: readonly string[];
  };

const columnClasses: Record<CheckboxGroupColumns, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 @md:grid-cols-2',
};

/** Several answers to one question: a fieldset named by its legend with a Checkbox per option. */
export function CheckboxGroup({
  className,
  columns = 1,
  disabled = false,
  disabledReason,
  error,
  hint,
  legend,
  legendHidden = false,
  name,
  onValueChange,
  options,
  value,
  ...props
}: CheckboxGroupProps) {
  const messageId = useId();
  return (
    <fieldset
      aria-describedby={error || hint ? messageId : undefined}
      aria-invalid={error ? true : undefined}
      className={cn('@container m-0 min-w-0 border-0 p-0', className)}
      {...props}
    >
      <legend className={cn('p-0', !legendHidden && 'mb-(--w-gap-xs)')}>
        {legendHidden ? (
          <VisuallyHidden>{legend}</VisuallyHidden>
        ) : (
          <Text asChild variant="label-md">
            <span>{legend}</span>
          </Text>
        )}
      </legend>
      <div className="grid gap-(--w-gap-xs)">
        <div className={cn('grid gap-x-(--w-gap-lg)', columnClasses[columns])}>
          {options.map((option) => (
            <Checkbox
              key={option.value}
              checked={value.includes(option.value)}
              disabled={disabled}
              disabledReason={disabledReason ?? ''}
              invalid={Boolean(error)}
              name={name}
              onChange={(event) =>
                onValueChange(
                  event.target.checked
                    ? [...value, option.value]
                    : value.filter((item) => item !== option.value),
                )
              }
              value={option.value}
            >
              {option.label}
            </Checkbox>
          ))}
        </div>
        {error ? (
          <ErrorText id={messageId}>{error}</ErrorText>
        ) : (
          hint && <HelperText id={messageId}>{hint}</HelperText>
        )}
      </div>
    </fieldset>
  );
}
