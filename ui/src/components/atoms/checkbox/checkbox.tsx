'use client';

import { Check } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { cn } from '@/lib/cn';
import { checkFocusClasses, checkInputClasses, checkRowClasses } from '@/lib/control-classes';
import type { DisabledState } from '@/lib/disabled';
import { inactiveCheck, InactiveTooltip, useInactive } from '@/lib/inactive';

export type CheckboxProps = Omit<ComponentProps<'input'>, 'type' | 'disabled'> &
  DisabledState & {
    /** The visible text; the whole row is the hit area. */
    children: ReactNode;
    /** Shows the danger border and sets `aria-invalid`. Pair it with an ErrorText. */
    invalid?: boolean;
  };

// A native checkbox, invisible over its row, drives the box drawn beside it.
export function Checkbox({
  children,
  className,
  disabled = false,
  disabledReason,
  invalid = false,
  ...props
}: CheckboxProps) {
  const state = useInactive(disabled && disabledReason, props['aria-describedby']);
  return (
    <InactiveTooltip id={state.id} keep={Boolean(disabledReason)} reason={state.reason}>
      <label
        className={cn(
          checkRowClasses,
          'gap-2.5',
          disabled ? 'cursor-not-allowed opacity-(--w-opacity-disabled)' : 'cursor-pointer',
          className,
        )}
      >
        <span className="relative inline-flex flex-none">
          <input
            type="checkbox"
            {...props}
            {...inactiveCheck(disabled, props)}
            aria-describedby={state.describedBy}
            aria-invalid={invalid || undefined}
            className={checkInputClasses}
          />
          <span
            aria-hidden="true"
            className={cn(
              'flex size-(--w-size-checkbox) items-center justify-center rounded-control border bg-(--w-color-bg-input) text-on-action transition-[background-color,border-color] duration-(--w-duration-fast) ease-standard',
              invalid ? 'border-danger' : 'border-border-strong',
              !disabled && !invalid && 'group-hover/check:border-link',
              'peer-checked:border-action peer-checked:bg-action peer-checked:[&>svg]:scale-100 peer-checked:[&>svg]:opacity-100',
              !disabled &&
                'group-hover/check:peer-checked:border-action-hover group-hover/check:peer-checked:bg-action-hover',
              // An invalid box keeps its danger border on top of the action fill.
              invalid && 'peer-checked:border-danger group-hover/check:peer-checked:border-danger',
              'forced-colors:peer-checked:bg-[Highlight] forced-colors:peer-checked:text-[HighlightText] forced-colors:peer-checked:forced-color-adjust-none',
              checkFocusClasses,
            )}
          >
            <Icon
              icon={Check}
              size="sm"
              weight="strong"
              className="scale-50 opacity-0 transition-[opacity,scale] duration-(--w-duration-fast) ease-enter motion-reduce:transition-none"
            />
          </span>
        </span>
        <span>{children}</span>
      </label>
    </InactiveTooltip>
  );
}
