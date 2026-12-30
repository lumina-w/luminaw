'use client';

import { Eye, EyeOff } from 'lucide-react';
import { type ComponentProps, type ReactNode, useState } from 'react';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { cn } from '@/lib/cn';
import { fieldClasses } from '@/lib/control-classes';
import type { DisabledState } from '@/lib/disabled';
import { InactiveTooltip, useInactive } from '@/lib/inactive';

export type InputProps = Omit<ComponentProps<'input'>, 'disabled'> &
  DisabledState & {
    /** Classes for the box around the native input. */
    className?: string;
    /** Shows the danger border and sets `aria-invalid`. Pair it with an ErrorText. */
    invalid?: boolean;
    /** Why a `readOnly` field cannot change, shown and read as `disabledReason` is. */
    readOnlyReason?: string;
    /**
     * With `type="password"`, adds a button that shows and hides what was typed, with this
     * accessible name (Show password).
     */
    revealLabel?: string;
    /** A small control or unit at the end of the field, such as a currency code. */
    trailing?: ReactNode;
  };

export function Input({
  className,
  disabled = false,
  disabledReason,
  invalid = false,
  readOnly = false,
  readOnlyReason,
  revealLabel,
  trailing,
  type = 'text',
  ...props
}: InputProps) {
  const [revealed, setRevealed] = useState(false);
  const state = useInactive(
    disabled ? disabledReason : readOnly && readOnlyReason,
    props['aria-describedby'],
  );
  // A disabled field takes no action, so it has no toggle; showing a read-only value only reads it.
  const reveal = type === 'password' && revealLabel !== undefined && !disabled;
  return (
    <InactiveTooltip
      className="w-full"
      id={state.id}
      keep={Boolean(disabledReason || readOnlyReason)}
      reason={state.reason}
    >
      <div
        data-field=""
        className={cn(
          'flex items-stretch',
          fieldClasses,
          'has-[input:focus]:border-link has-[input:focus-visible]:outline-(length:--w-focus-ring-width) has-[input:focus-visible]:outline-offset-(--w-focus-ring-offset) has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-solid has-[input:user-invalid]:border-danger',
          !disabled && !readOnly && !invalid && 'hover:border-fg-muted',
          readOnly && 'bg-subtle',
          invalid && 'border-danger has-[input:focus]:border-danger',
          disabled && 'cursor-not-allowed bg-subtle opacity-(--w-opacity-disabled)',
          className,
        )}
      >
        <input
          type={reveal && revealed ? 'text' : type}
          {...props}
          readOnly={disabled || readOnly}
          aria-describedby={state.describedBy}
          aria-disabled={disabled || undefined}
          aria-invalid={invalid || undefined}
          className="m-0 w-full min-w-0 flex-1 cursor-[inherit] rounded-[inherit] border-0 bg-transparent px-3.5 py-0 text-inherit [font:inherit] tracking-[inherit] placeholder:text-fg-muted placeholder:opacity-100 focus-visible:outline-none"
        />
        {reveal && (
          <IconButton
            aria-label={revealLabel}
            className="self-center"
            icon={Eye}
            onClick={() => setRevealed((value) => !value)}
            pressed={revealed}
            pressedIcon={EyeOff}
            variant="field"
          />
        )}
        {trailing && <div className="flex flex-none items-center pe-3.5">{trailing}</div>}
      </div>
    </InactiveTooltip>
  );
}
