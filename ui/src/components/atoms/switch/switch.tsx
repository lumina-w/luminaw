'use client';

import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { checkFocusClasses, checkInputClasses, checkRowClasses } from '@/lib/control-classes';
import type { DisabledState } from '@/lib/disabled';
import { inactiveCheck, InactiveTooltip, useInactive } from '@/lib/inactive';

export type SwitchProps = Omit<ComponentProps<'input'>, 'type' | 'role' | 'disabled'> &
  DisabledState & {
    /** The setting (Email notifications); the switch itself reports on or off. */
    children: ReactNode;
  };

// A native checkbox with the switch role, invisible over its row, drives the track beside it.
export function Switch({
  children,
  className,
  disabled = false,
  disabledReason,
  ...props
}: SwitchProps) {
  const state = useInactive(disabled && disabledReason, props['aria-describedby']);
  return (
    <InactiveTooltip id={state.id} keep={Boolean(disabledReason)} reason={state.reason}>
      <label
        className={cn(
          checkRowClasses,
          'gap-3',
          disabled ? 'cursor-not-allowed opacity-(--w-opacity-disabled)' : 'cursor-pointer',
          className,
        )}
      >
        <span>{children}</span>
        <span className="relative inline-flex flex-none">
          <input
            role="switch"
            type="checkbox"
            {...props}
            {...inactiveCheck(disabled, props)}
            aria-describedby={state.describedBy}
            className={checkInputClasses}
          />
          <span
            aria-hidden="true"
            className={cn(
              'relative box-border h-(--w-size-switch-height) w-(--w-size-switch-width) rounded-(--w-radius-round) border border-border-strong bg-(--w-color-bg-input) transition-[background-color,border-color] duration-(--w-duration-base) ease-standard',
              !disabled && 'group-hover/check:border-link',
              'peer-checked:border-action peer-checked:bg-action peer-checked:[&>span]:translate-x-[calc(var(--w-size-switch-width)-var(--w-size-switch-thumb)-4px)] peer-checked:[&>span]:bg-on-action',
              !disabled &&
                'group-hover/check:peer-checked:border-action-hover group-hover/check:peer-checked:bg-action-hover',
              'forced-colors:peer-checked:bg-[Highlight] forced-colors:peer-checked:forced-color-adjust-none forced-colors:peer-checked:[&>span]:bg-[HighlightText]',
              checkFocusClasses,
            )}
          >
            <span className="absolute top-1/2 left-0.5 size-[calc(var(--w-size-switch-thumb)-2px)] -translate-y-1/2 rounded-(--w-radius-round) bg-fg-muted transition-[translate,background-color] duration-(--w-duration-base) ease-standard motion-reduce:transition-none forced-colors:bg-[CanvasText]" />
          </span>
        </span>
      </label>
    </InactiveTooltip>
  );
}
