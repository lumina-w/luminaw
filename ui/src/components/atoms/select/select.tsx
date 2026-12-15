'use client';

import * as SelectPrimitive from '@radix-ui/react-select';
import { useId, useState, type Ref } from 'react';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';
import { useDisabledHint } from '@/components/atoms/form/form';
import { Icon } from '@/components/atoms/icon/icon';
import { DisabledReason } from '@/components/atoms/tooltip/tooltip';

/** A disabled option shows its reason under its label. */
export type SelectOption = DisabledState & {
  value: string;
  label: string;
};

export type SelectProps = DisabledState & {
  /** The trigger, the control a form library focuses. */
  ref?: Ref<HTMLButtonElement>;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Text shown until a value is chosen. */
  placeholder?: string;
  /** Localized text shown in the open list when no option can be selected. */
  emptyText: string;
  /** Submits the value with a form through a hidden input. */
  name?: string;
  /** Lets a `<Label htmlFor>` name the control. */
  id?: string;
  /** Announces that a selection is required; validate the value when the form is submitted. */
  required?: boolean;
  invalid?: boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  className?: string;
};

/** Gap between the trigger and the list, in pixels: the `gap-2xs` token. */
const GAP = 6;
/** Space kept between the list and the viewport edge, in pixels. */
const EDGE = 8;

/**
 * Single select on the Radix select primitive (ARIA select-only combobox): keeps the brand look
 * in every browser, opens in a portal that flips to stay in the viewport, and works with
 * arrows, Home, End, typing, Enter, Space, Escape and Tab.
 */
export function Select({
  ref,
  options,
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen,
  onOpenChange,
  placeholder,
  emptyText,
  name,
  id,
  required,
  invalid,
  disabled,
  disabledReason,
  className,
  ...aria
}: SelectProps) {
  const hint = useDisabledHint(disabled, disabledReason, aria['aria-describedby']);
  const autoId = useId();
  const [internal, setInternal] = useState(defaultValue);
  const current = value !== undefined ? value : internal;
  const enabled = options.some((option) => !option.disabled);

  const change = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <DisabledReason block persistent id={hint.hint} reason={disabledReason}>
      <div className={cn('w-select', className)}>
        <SelectPrimitive.Root
          defaultOpen={defaultOpen}
          disabled={disabled}
          onOpenChange={onOpenChange}
          onValueChange={change}
          open={open}
          // Radix treats an empty string as no value, which shows the placeholder.
          value={current ?? ''}
        >
          <SelectPrimitive.Trigger
            aria-invalid={invalid || undefined}
            aria-required={required || undefined}
            className={cn('w-input', 'w-select__button')}
            id={id}
            ref={ref}
            {...aria}
            aria-describedby={hint.describedBy}
          >
            <span className="w-select__value">
              <SelectPrimitive.Value placeholder={placeholder} />
            </span>
            <SelectPrimitive.Icon asChild>
              <Icon className="w-select__caret" name="caret-down" size="sm" />
            </SelectPrimitive.Icon>
          </SelectPrimitive.Trigger>
          <SelectPrimitive.Portal>
            <SelectPrimitive.Content
              className="w-select__list"
              collisionPadding={EDGE}
              position="popper"
              sideOffset={GAP}
            >
              <SelectPrimitive.Viewport>
                {options.map((option, index) => {
                  const reasonId =
                    option.disabled && option.disabledReason
                      ? `${autoId}-${index}-reason`
                      : undefined;
                  return (
                    <SelectPrimitive.Item
                      aria-describedby={reasonId}
                      className="w-select__option"
                      disabled={option.disabled}
                      key={option.value}
                      value={option.value}
                    >
                      <span className="w-select__text">
                        <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                        {reasonId && (
                          <span className="w-select__reason" id={reasonId}>
                            {option.disabledReason}
                          </span>
                        )}
                      </span>
                      <SelectPrimitive.ItemIndicator className="w-select__check">
                        <Icon name="check" size="sm" />
                      </SelectPrimitive.ItemIndicator>
                    </SelectPrimitive.Item>
                  );
                })}
                {!enabled && (
                  <div
                    aria-disabled="true"
                    aria-selected={false}
                    className="w-select__empty"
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
    </DisabledReason>
  );
}
