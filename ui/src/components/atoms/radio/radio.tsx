'use client';

import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { checkFocusClasses, checkInputClasses, checkRowClasses } from '@/lib/control-classes';
import type { DisabledState } from '@/lib/disabled';
import { inactiveCheck, InactiveTooltip, useInactive } from '@/lib/inactive';

export type RadioProps = Omit<ComponentProps<'input'>, 'type' | 'disabled' | 'value'> &
  DisabledState & {
    /** The visible text; the whole row is the hit area. */
    children: ReactNode;
    /** What the form sends when this option is chosen. */
    value?: ComponentProps<'input'>['value'];
  };

// A native radio, invisible over its row, drives the circle drawn beside it.
export function Radio({
  children,
  className,
  disabled = false,
  disabledReason,
  ...props
}: RadioProps) {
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
            type="radio"
            {...props}
            {...inactiveCheck(disabled, props)}
            aria-describedby={state.describedBy}
            className={checkInputClasses}
          />
          <span
            aria-hidden="true"
            className={cn(
              'flex size-(--w-size-checkbox) items-center justify-center rounded-(--w-radius-round) border border-border-strong bg-(--w-color-bg-input) transition-[background-color,border-color] duration-(--w-duration-fast) ease-standard',
              !disabled && 'group-hover/check:border-link',
              'peer-checked:border-action peer-checked:bg-action peer-checked:[&>span]:scale-100',
              !disabled &&
                'group-hover/check:peer-checked:border-action-hover group-hover/check:peer-checked:bg-action-hover',
              'forced-colors:peer-checked:bg-[Highlight] forced-colors:peer-checked:forced-color-adjust-none',
              checkFocusClasses,
            )}
          >
            <span className="size-(--w-size-radio-dot) scale-0 rounded-(--w-radius-round) bg-on-action transition-[scale] duration-(--w-duration-fast) ease-enter motion-reduce:transition-none forced-colors:bg-[HighlightText]" />
          </span>
        </span>
        <span>{children}</span>
      </label>
    </InactiveTooltip>
  );
}
