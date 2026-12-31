'use client';

import { type ComponentProps, useId, useState } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { VisuallyHidden } from '@/components/atoms/visually-hidden/visually-hidden';
import { cn } from '@/lib/cn';
import { checkFocusClasses, checkInputClasses } from '@/lib/control-classes';
import { type Glyph, glyphProps } from '@/lib/glyph';

export interface SegmentOption {
  /** The icon before the text. */
  icon?: Glyph;
  /** Shows only the icon; the label still names the option. */
  iconOnly?: boolean;
  /** The text of the option, one or two words. */
  label: string;
  /** The value sent when the option is chosen, unique among them. */
  value: string;
}

export interface SegmentedFilterProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'defaultValue' | 'onChange' | 'role'
> {
  /** The option chosen first when the filter keeps its own; the first one by default. */
  defaultValue?: string;
  /** The name of the group, such as "View". */
  label: string;
  /** The name of the choice in the data of a form. */
  name?: string;
  /** Called with the value the person chooses. */
  onValueChange?: (value: string) => void;
  /** Two to five options. */
  options: SegmentOption[];
  /** The chosen option when the product owns it; pair it with `onValueChange`. */
  value?: string;
}

/** Two to five joined options where exactly one is chosen, built on native radios. */
export function SegmentedFilter({
  className,
  defaultValue,
  label,
  name,
  onValueChange,
  options,
  value,
  ...props
}: SegmentedFilterProps) {
  const group = useId();
  const [own, setOwn] = useState(defaultValue ?? options[0]?.value);
  const chosen = value ?? own;
  return (
    <div
      aria-label={label}
      role="radiogroup"
      className={cn(
        'inline-flex max-w-full rounded-control border border-border-strong',
        className,
      )}
      {...props}
    >
      {options.map((option) => (
        <label
          key={option.value}
          className="group relative inline-flex min-w-0 cursor-pointer not-first:border-s not-first:border-border-strong"
        >
          <input
            type="radio"
            checked={option.value === chosen}
            className={checkInputClasses}
            name={name ?? group}
            value={option.value}
            onChange={() => {
              setOwn(option.value);
              onValueChange?.(option.value);
            }}
          />
          <span
            className={cn(
              'inline-flex min-h-(--w-size-control-md) items-center gap-2 px-4 font-display text-nav text-fg-muted uppercase transition-[background-color,color] duration-(--w-duration-base) ease-standard group-hover:text-fg peer-checked:bg-action peer-checked:text-on-action',
              checkFocusClasses,
            )}
          >
            {option.icon && <Icon {...glyphProps(option.icon)} />}
            {option.iconOnly ? <VisuallyHidden>{option.label}</VisuallyHidden> : option.label}
          </span>
        </label>
      ))}
    </div>
  );
}
