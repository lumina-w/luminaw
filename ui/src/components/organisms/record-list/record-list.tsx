import type { ComponentProps, ReactNode } from 'react';
import { Heading, type HeadingLevel } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type RecordListVariant = 'cards' | 'rows';

export interface RecordListItem {
  /** The buttons or the menu of the record. */
  actions?: ReactNode;
  /** The state, beside the title. */
  badges?: ReactNode;
  /** One line about the record. */
  description?: ReactNode;
  /** The page of the record; it makes the title a link. */
  href?: string;
  /** A stable key. */
  id: string;
  /** A photo or an icon before the text. */
  media?: ReactNode;
  /** The date or the amount, under the description. */
  meta?: ReactNode;
  /** The name of the record. */
  title: ReactNode;
}

export interface RecordListProps extends Omit<ComponentProps<'ul'>, 'children'> {
  /** What shows with no records, usually an EmptyState. */
  empty?: ReactNode;
  /** The records, in order. */
  items: readonly RecordListItem[];
  /** Names the list for screen readers. */
  label: string;
  /** The level of each title. */
  level?: HeadingLevel;
  /** A line between records, or a box around each one. */
  variant?: RecordListVariant;
}

/** Records one under another, each with its title, state, facts and buttons. */
export function RecordList({
  className,
  empty,
  items,
  label,
  level = 3,
  variant = 'rows',
  ...props
}: RecordListProps) {
  if (items.length === 0 && empty) return <>{empty}</>;
  return (
    <ul
      aria-label={label}
      data-record-list={variant}
      className={cn(
        '@container m-0 grid min-w-0 list-none p-0',
        variant === 'cards' && 'gap-(--w-gap-md)',
        className,
      )}
      {...props}
    >
      {items.map((item) => (
        <li
          key={item.id}
          className={cn(
            'flex min-w-0 flex-wrap items-start gap-(--w-gap-md)',
            variant === 'cards'
              ? 'rounded-(--w-radius-surface) border border-border bg-surface p-(--w-inset-lg)'
              : 'border-border py-(--w-inset-lg) not-first:border-t',
          )}
        >
          {item.media && <div className="flex-none">{item.media}</div>}
          <div className="grid min-w-0 flex-1 gap-(--w-gap-3xs)">
            <div className="flex flex-wrap items-center gap-(--w-gap-xs)">
              <Heading level={level} variant="heading-xs">
                {item.href ? (
                  <a
                    className="text-inherit no-underline hover:text-link-hover hover:underline"
                    href={item.href}
                  >
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </Heading>
              {item.badges}
            </div>
            {item.description && (
              <Text asChild variant="body-sm" tone="secondary">
                <div>{item.description}</div>
              </Text>
            )}
            {item.meta && (
              <Text asChild variant="caption" tone="secondary">
                <div>{item.meta}</div>
              </Text>
            )}
          </div>
          {item.actions && (
            <div className="flex basis-full flex-wrap gap-(--w-gap-xs) @xl:basis-auto">
              {item.actions}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
