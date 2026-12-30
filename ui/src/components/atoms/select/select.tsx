'use client';

import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
import { type Ref, useId, useState } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { cn } from '@/lib/cn';
import { fieldClasses } from '@/lib/control-classes';
import type { DisabledState } from '@/lib/disabled';
import { InactiveTooltip, useInactive } from '@/lib/inactive';

/** A disabled option shows its reason under its label. */
export type SelectOption = DisabledState & {
  value: string;
  label: string;
};

export type SelectProps = DisabledState & {
  /** The id of the text that describes the field, such as an ErrorText. */
  'aria-describedby'?: string;
  /** The accessible name, when no visible Label names the field. */
  'aria-label'?: string;
  /** The id of the element that names the field, when it is not a Label. */
  'aria-labelledby'?: string;
  /** Classes for the box around the trigger. */
  className?: string;
  /** Opens the list on the first render while it stays uncontrolled. */
  defaultOpen?: boolean;
  /** The option chosen on the first render while the field stays uncontrolled. */
  defaultValue?: string;
  /** The text in the open list when no option can be chosen. */
  emptyText: string;
  /** Lets a Label name the field through `htmlFor`. */
  id?: string;
  /** Shows the danger border and sets `aria-invalid`. Pair it with an ErrorText. */
  invalid?: boolean;
  /** Sends the value with a form through a hidden input. */
  name?: string;
  /** Called when the list opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Called with the value of the chosen option. */
  onValueChange?: (value: string) => void;
  /** The open state, for a controlled list. */
  open?: boolean;
  /** The options: `value`, `label` and, for a disabled one, `disabled` with `disabledReason`. */
  options: SelectOption[];
  /** The text shown until an option is chosen. */
  placeholder?: string;
  /** The trigger, the control a form library focuses. */
  ref?: Ref<HTMLButtonElement>;
  /** Announces that a choice is required; the product checks it when the form is sent. */
  required?: boolean;
  /** The chosen option, for a controlled field. */
  value?: string;
};

/** Gap between the trigger and the list, in pixels: the `gap-2xs` token. */
const GAP = 6;
/** Space kept between the list and the viewport edge, in pixels. */
const EDGE = 8;

export function Select({
  className,
  defaultOpen = false,
  defaultValue,
  disabled = false,
  disabledReason,
  emptyText,
  id,
  invalid = false,
  name,
  onOpenChange,
  onValueChange,
  open,
  options,
  placeholder,
  ref,
  required = false,
  value,
  ...aria
}: SelectProps) {
  const state = useInactive(disabled && disabledReason, aria['aria-describedby']);
  const listId = useId();
  const [ownValue, setOwnValue] = useState(defaultValue);
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const current = value ?? ownValue;
  const enabled = options.some((option) => !option.disabled);

  return (
    <InactiveTooltip
      className="w-full"
      id={state.id}
      keep={Boolean(disabledReason)}
      reason={state.reason}
    >
      <div
        data-field=""
        className={cn('relative w-full max-w-full min-w-(--w-size-input-min-width)', className)}
      >
        {/* A disabled field stays focusable: the list never opens and typing never picks. */}
        <SelectPrimitive.Root
          open={!disabled && (open ?? ownOpen)}
          onOpenChange={(next) => {
            if (disabled) return;
            setOwnOpen(next);
            onOpenChange?.(next);
          }}
          onValueChange={(next) => {
            if (disabled) return;
            if (value === undefined) setOwnValue(next);
            onValueChange?.(next);
          }}
          // Radix treats an empty string as no value, which shows the placeholder.
          value={current ?? ''}
        >
          <SelectPrimitive.Trigger
            {...aria}
            ref={ref}
            id={id}
            aria-describedby={state.describedBy}
            aria-disabled={disabled || undefined}
            aria-invalid={invalid || undefined}
            aria-required={required || undefined}
            className={cn(
              fieldClasses,
              'flex min-w-0 cursor-pointer items-center gap-2 px-3.5 text-start whitespace-nowrap focus:border-link data-placeholder:text-fg-muted data-[state=open]:border-link',
              !disabled && !invalid && 'not-focus:hover:border-fg-muted',
              invalid && 'border-danger focus:border-danger data-[state=open]:border-danger',
              disabled && 'cursor-not-allowed bg-subtle opacity-(--w-opacity-disabled)',
            )}
          >
            <span className="flex-1 truncate">
              <SelectPrimitive.Value placeholder={placeholder} />
            </span>
            <SelectPrimitive.Icon asChild>
              <Icon
                icon={ChevronDown}
                size="sm"
                className="text-fg-muted transition-[rotate] duration-(--w-duration-base) ease-standard in-data-[state=open]:rotate-180 motion-reduce:transition-none"
              />
            </SelectPrimitive.Icon>
          </SelectPrimitive.Trigger>
          <SelectPrimitive.Portal>
            <SelectPrimitive.Content
              className="z-(--w-z-index-overlay) box-border max-h-[min(320px,var(--radix-select-content-available-height))] w-(--radix-select-trigger-width) animate-[w-select-in_var(--w-duration-base)_var(--w-easing-enter)] overflow-y-auto rounded-control border border-border-strong bg-surface py-1.5 font-body text-body-md leading-[1.6] text-fg shadow-overlay data-[side=top]:[--_select-from:var(--w-offset-2xs)] motion-reduce:animate-none"
              collisionPadding={EDGE}
              position="popper"
              sideOffset={GAP}
            >
              <SelectPrimitive.Viewport>
                {options.map((option, index) => {
                  const reasonId =
                    option.disabled && option.disabledReason
                      ? `${listId}-${index}-reason`
                      : undefined;
                  return (
                    <SelectPrimitive.Item
                      key={option.value}
                      aria-describedby={reasonId}
                      disabled={option.disabled}
                      value={option.value}
                      className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2.5 whitespace-nowrap transition-[background-color,color] duration-(--w-duration-fast) ease-standard outline-none data-disabled:cursor-not-allowed data-disabled:text-fg-muted data-disabled:opacity-(--w-opacity-disabled) data-highlighted:bg-subtle data-highlighted:text-link data-[state=checked]:font-(weight:--w-weight-selected) data-[state=checked]:text-link forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight]"
                    >
                      <span className="grid">
                        <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                        {reasonId && (
                          <span className="text-caption-sm whitespace-normal" id={reasonId}>
                            {option.disabledReason}
                          </span>
                        )}
                      </span>
                      <SelectPrimitive.ItemIndicator className="ms-auto">
                        <Icon icon={Check} size="sm" />
                      </SelectPrimitive.ItemIndicator>
                    </SelectPrimitive.Item>
                  );
                })}
                {!enabled && (
                  <div
                    aria-disabled="true"
                    aria-selected={false}
                    className="px-3.5 py-2.5 text-fg-muted"
                    role="option"
                  >
                    {emptyText}
                  </div>
                )}
              </SelectPrimitive.Viewport>
            </SelectPrimitive.Content>
          </SelectPrimitive.Portal>
        </SelectPrimitive.Root>
        {name && <input disabled={disabled} name={name} type="hidden" value={current ?? ''} />}
      </div>
    </InactiveTooltip>
  );
}
