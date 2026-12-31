'use client';

import { Check } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { cn } from '@/lib/cn';
import { checkInputClasses } from '@/lib/control-classes';
import type { DisabledState } from '@/lib/disabled';
import { inactiveCheck, InactiveTooltip, useInactive } from '@/lib/inactive';

export type ChoiceChipProps = Omit<ComponentProps<'input'>, 'type' | 'disabled' | 'value'> &
  DisabledState & {
    /** The visible text; it names the option. */
    children: ReactNode;
    /** `radio` picks one option of a group; `checkbox` picks several. */
    type?: 'radio' | 'checkbox';
    /** What the form sends when this option is chosen. */
    value?: ComponentProps<'input'>['value'];
  };

export function ChoiceChip({
  children,
  className,
  disabled = false,
  disabledReason,
  type = 'radio',
  ...props
}: ChoiceChipProps) {
  const state = useInactive(disabled && disabledReason, props['aria-describedby']);
  return (
    <InactiveTooltip id={state.id} keep={Boolean(disabledReason)} reason={state.reason}>
      <label
        data-inactive={disabled || undefined}
        className={cn(
          'relative inline-flex min-h-(--w-size-form-target) cursor-pointer items-center gap-1.5 rounded-control border border-border-strong bg-(--w-color-bg-input) px-3.5 py-2 font-body text-caption leading-[1.3] text-fg transition-[background-color,border-color,color] duration-(--w-duration-base) ease-standard',
          'not-data-inactive:hover:border-link not-data-inactive:hover:text-link',
          'has-checked:border-action has-checked:bg-action has-checked:font-(weight:--w-weight-selected) has-checked:text-on-action not-data-inactive:hover:has-checked:border-action-hover not-data-inactive:hover:has-checked:bg-action-hover not-data-inactive:hover:has-checked:text-on-action',
          'has-focus-visible:outline-(length:--w-focus-ring-width) has-focus-visible:outline-offset-(--w-focus-ring-offset) has-focus-visible:outline-focus has-focus-visible:outline-solid',
          'forced-colors:has-checked:border-[Highlight] forced-colors:has-checked:bg-[Highlight] forced-colors:has-checked:text-[HighlightText] forced-colors:has-checked:forced-color-adjust-none',
          disabled && 'cursor-not-allowed opacity-(--w-opacity-disabled)',
          className,
        )}
      >
        <input
          type={type}
          {...props}
          {...inactiveCheck(disabled, props)}
          aria-describedby={state.describedBy}
          className={checkInputClasses}
        />
        <Icon icon={Check} size="sm" className="hidden peer-checked:block" />
        <span>{children}</span>
      </label>
    </InactiveTooltip>
  );
}
