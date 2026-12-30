'use client';

import { type ComponentProps, useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';
import { fieldClasses } from '@/lib/control-classes';
import type { DisabledState } from '@/lib/disabled';
import { InactiveTooltip, useInactive } from '@/lib/inactive';
import { mergeRefs } from '@/lib/merge-refs';

export type TextareaProps = Omit<ComponentProps<'textarea'>, 'disabled'> &
  DisabledState & {
    /** Shows the danger border and sets `aria-invalid`. Pair it with an ErrorText. */
    invalid?: boolean;
    /** Why a `readOnly` field cannot change, shown and read as `disabledReason` is. */
    readOnlyReason?: string;
  };

/** The field grows with its content, so the whole answer is always visible. */
function fit(textarea: HTMLTextAreaElement | null) {
  if (!textarea) return;
  textarea.style.height = 'auto';
  textarea.style.height = `${textarea.scrollHeight}px`;
}

export function Textarea({
  className,
  disabled = false,
  disabledReason,
  invalid = false,
  onInput,
  readOnly = false,
  readOnlyReason,
  ref,
  ...props
}: TextareaProps) {
  const own = useRef<HTMLTextAreaElement>(null);
  const state = useInactive(
    disabled ? disabledReason : readOnly && readOnlyReason,
    props['aria-describedby'],
  );

  useEffect(() => {
    fit(own.current);
  }, [props.defaultValue, props.value]);

  return (
    <InactiveTooltip
      className="w-full"
      id={state.id}
      keep={Boolean(disabledReason || readOnlyReason)}
      reason={state.reason}
    >
      <textarea
        {...props}
        ref={mergeRefs(own, ref)}
        readOnly={disabled || readOnly}
        aria-describedby={state.describedBy}
        aria-disabled={disabled || undefined}
        aria-invalid={invalid || undefined}
        onInput={(event) => {
          onInput?.(event);
          fit(own.current);
        }}
        className={cn(
          fieldClasses,
          'block resize-y overflow-y-hidden px-3.5 py-2 whitespace-pre-wrap placeholder:text-fg-muted placeholder:opacity-100 user-invalid:border-danger focus:border-link',
          !disabled && !readOnly && !invalid && 'not-focus:hover:border-fg-muted',
          readOnly && 'bg-subtle',
          invalid && 'border-danger focus:border-danger',
          disabled && 'cursor-not-allowed resize-none bg-subtle opacity-(--w-opacity-disabled)',
          className,
        )}
      />
    </InactiveTooltip>
  );
}
