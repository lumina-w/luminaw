import type { ComponentProps, ReactNode } from 'react';
import { Chip } from '@/components/atoms/chip/chip';
import { cn } from '@/lib/cn';

export interface ChipListItem {
  /** A visible counter after the text. */
  count?: number;
  /** The text of the chip. */
  label: ReactNode;
  /** A stable key, and the value of a filter. */
  value: string;
}

export interface ChipListProps extends Omit<ComponentProps<'ul'>, 'children' | 'onChange'> {
  /** The chips, in order. */
  items: readonly ChipListItem[];
  /** What the list is, for screen readers, such as "Topics". */
  label?: string;
}

/** A list of short attributes, such as the topics of an article. */
export function ChipList({ className, items, label, ...props }: ChipListProps) {
  return (
    <ul
      aria-label={label}
      className={cn('m-0 flex list-none flex-wrap items-center gap-2 p-0', className)}
      {...props}
    >
      {items.map((item) => (
        <li key={item.value}>
          <Chip count={item.count}>{item.label}</Chip>
        </li>
      ))}
    </ul>
  );
}
