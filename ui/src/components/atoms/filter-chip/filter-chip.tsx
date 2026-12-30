'use client';

import { Check } from 'lucide-react';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';
import { InactiveTooltip, useInactive } from '@/lib/inactive';

export type FilterChipProps = Omit<ComponentProps<'button'>, 'disabled'> &
  DisabledState & {
    /** The filter, one or two words. */
    children: ReactNode;
    /** A visible counter, such as the results of the filter; read after the text. */
    count?: number;
    /** Filter on or off, exposed as `aria-pressed`. A selected chip leads with a check mark. */
    selected: boolean;
  };

export function FilterChip({
  children,
  className,
  count,
  disabled = false,
  disabledReason,
  onClick,
  selected,
  type = 'button',
  ...props
}: FilterChipProps) {
  const state = useInactive(disabled && disabledReason, props['aria-describedby']);
  return (
    <InactiveTooltip id={state.id} keep={Boolean(disabledReason)} reason={state.reason}>
      <button
        type={type}
        aria-pressed={selected}
        {...props}
        aria-describedby={state.describedBy}
        aria-disabled={disabled || undefined}
        data-inactive={disabled || undefined}
        className={cn(
          'inline-flex cursor-pointer items-center gap-1.5 rounded-control border px-2.5 py-1.5 font-body text-chip transition-[background-color,border-color,color] duration-(--w-duration-base) ease-standard',
          selected
            ? 'border-action bg-action text-on-action not-data-inactive:hover:border-action-hover not-data-inactive:hover:bg-action-hover forced-colors:border-[Highlight] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none'
            : 'border-border bg-transparent text-fg not-data-inactive:hover:border-link not-data-inactive:hover:text-link',
          disabled && 'cursor-not-allowed opacity-(--w-opacity-disabled)',
          className,
        )}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          if (disabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }}
      >
        {selected && <Icon icon={Check} size="sm" className="-my-1" />}
        {children}
        {count !== undefined && (
          <>
            {' '}
            <span
              className={cn(
                'font-mono text-(length:--w-font-label-sm-size)',
                !selected && 'text-fg-muted',
              )}
            >
              {count}
            </span>
          </>
        )}
      </button>
    </InactiveTooltip>
  );
}
