'use client';

import type { ComponentProps } from 'react';
import { FilterChip } from '@/components/atoms/filter-chip/filter-chip';
import type { ChipListItem } from '@/components/molecules/chip-list/chip-list';
import { cn } from '@/lib/cn';

export interface FilterBarProps extends Omit<ComponentProps<'ul'>, 'children' | 'onChange'> {
  /** The filters, in order; each has a `value`, a `label` and an optional `count`. */
  items: readonly ChipListItem[];
  /** What the filters narrow, for screen readers, such as "Topics". */
  label?: string;
  /** Called with the values that are on after a filter is turned on or off. */
  onChange: (selected: string[]) => void;
  /** The values of the filters that are on. */
  selected: readonly string[];
}

/** Independent filters over a list; the product keeps which ones are on. */
export function FilterBar({
  className,
  items,
  label,
  onChange,
  selected,
  ...props
}: FilterBarProps) {
  return (
    <ul
      aria-label={label}
      className={cn('m-0 flex list-none flex-wrap items-center gap-2 p-0', className)}
      {...props}
    >
      {items.map(({ count, label: text, value }) => {
        const on = selected.includes(value);
        return (
          <li key={value}>
            <FilterChip
              count={count}
              selected={on}
              onClick={() =>
                onChange(on ? selected.filter((other) => other !== value) : [...selected, value])
              }
            >
              {text}
            </FilterChip>
          </li>
        );
      })}
    </ul>
  );
}
