import type { ComponentProps, ReactNode } from 'react';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type DetailListLayout = 'columns' | 'inline';
export type DetailListColumns = 1 | 2 | 3;

export interface DetailListItem {
  /** A stable key. */
  id: string;
  /** The name of the fact, such as "Email". */
  label: ReactNode;
  /** The fact: a text, a link, a badge or a short list. */
  value: ReactNode;
}

export interface DetailListProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The most columns of the `columns` layout; a narrow container shows fewer. */
  columns?: DetailListColumns;
  /** The facts, in the order read. */
  items: readonly DetailListItem[];
  /** Names the list for screen readers, when no title does. */
  label?: string;
  /** Facts in even columns, or one after another in a row that wraps. */
  layout?: DetailListLayout;
}

const columnClasses: Record<DetailListColumns, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 @md:grid-cols-2',
  3: 'grid-cols-1 @md:grid-cols-2 @2xl:grid-cols-3',
};

/** Facts about one record, each with its name over it. */
export function DetailList({
  className,
  columns = 2,
  items,
  label,
  layout = 'columns',
  ...props
}: DetailListProps) {
  const inline = layout === 'inline';
  return (
    <div
      role={label ? 'group' : undefined}
      aria-label={label}
      data-detail-list={layout}
      className={cn('min-w-0', !inline && '@container w-full', className)}
      {...props}
    >
      <dl
        className={cn(
          'm-0',
          inline
            ? 'flex flex-wrap gap-x-(--w-space-6) gap-y-(--w-space-2)'
            : cn('grid gap-(--w-space-4)', columnClasses[columns]),
        )}
      >
        {items.map((item) => (
          <div key={item.id} className="min-w-0">
            <dt>
              <Text asChild variant="caption" tone="secondary">
                <span>{item.label}</span>
              </Text>
            </dt>
            <dd className="m-0 wrap-anywhere">
              <Text asChild variant="body-sm">
                <div>{item.value}</div>
              </Text>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
