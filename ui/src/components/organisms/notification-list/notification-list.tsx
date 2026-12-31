'use client';

import { Bell } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { Text } from '@/components/atoms/text/text';
import { VisuallyHidden } from '@/components/atoms/visually-hidden/visually-hidden';
import { cn } from '@/lib/cn';
import { type Glyph, glyphProps } from '@/lib/glyph';

export interface NotificationItem {
  /** One line more. */
  body?: ReactNode;
  /** The time for machines. */
  dateTime?: string;
  /** Where it happened; it makes the notification a link. */
  href?: string;
  /** What it is about; a bell by default. */
  icon?: Glyph;
  /** A stable key, given back when it opens. */
  id: string;
  /** The time as it is read. */
  time: ReactNode;
  /** What happened. */
  title: ReactNode;
  /** Whether the person has not opened it. */
  unread?: boolean;
  /** Whether it cannot wait. */
  urgent?: boolean;
}

export interface NotificationListProps extends Omit<ComponentProps<'ul'>, 'children'> {
  /** What shows with no notifications. */
  empty?: ReactNode;
  /** The notifications, newest first. */
  items: readonly NotificationItem[];
  /** Names the list for screen readers. */
  label: string;
  /** Called when the person opens one, to mark it as read. */
  onOpen?: (id: string) => void;
  /** Says for screen readers that one is not read. */
  unreadLabel: string;
  /** Says for screen readers that one is urgent. */
  urgentLabel?: string;
}

const actionClasses =
  'grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-(--w-gap-md) border-0 bg-transparent p-(--w-inset-md) text-start font-body text-fg no-underline';
const pressClasses =
  'cursor-pointer transition-colors duration-(--w-duration-fast) ease-standard hover:bg-subtle focus-visible:-outline-offset-2';

/** What happened while the person was away; each notification leads to where it happened. */
export function NotificationList({
  className,
  empty,
  items,
  label,
  onOpen,
  unreadLabel,
  urgentLabel,
  ...props
}: NotificationListProps) {
  if (items.length === 0 && empty) return <>{empty}</>;
  return (
    <ul aria-label={label} className={cn('m-0 grid min-w-0 list-none p-0', className)} {...props}>
      {items.map((item) => {
        const content = (
          <>
            <span
              aria-hidden="true"
              className={cn(
                'grid size-(--w-size-icon-lg) place-items-center rounded-full',
                item.urgent ? 'bg-danger-subtle text-danger' : 'bg-subtle text-link',
              )}
            >
              <Icon {...glyphProps(item.icon ?? Bell)} size="sm" />
            </span>
            <span className="grid min-w-0 gap-(--w-gap-3xs) wrap-anywhere">
              <Text asChild>
                <span className={cn(item.unread && '[font-weight:var(--w-font-label-md-weight)]')}>
                  {item.unread && <VisuallyHidden>{unreadLabel}: </VisuallyHidden>}
                  {item.urgent && urgentLabel && <VisuallyHidden>{urgentLabel}: </VisuallyHidden>}
                  {item.title}
                </span>
              </Text>
              {item.body && (
                <Text asChild variant="body-sm" tone="secondary">
                  <span>{item.body}</span>
                </Text>
              )}
              <Text asChild variant="caption" tone="secondary">
                <time dateTime={item.dateTime}>{item.time}</time>
              </Text>
            </span>
            {item.unread && (
              <span
                aria-hidden="true"
                data-unread=""
                className="mt-(--w-gap-xs) size-(--w-size-status-dot) rounded-full bg-action"
              />
            )}
          </>
        );
        return (
          <li key={item.id} className="border-border not-first:border-t">
            {item.href ? (
              <a
                className={cn(actionClasses, pressClasses)}
                href={item.href}
                onClick={() => onOpen?.(item.id)}
              >
                {content}
              </a>
            ) : onOpen ? (
              <button
                type="button"
                className={cn(actionClasses, pressClasses)}
                onClick={() => onOpen(item.id)}
              >
                {content}
              </button>
            ) : (
              <div className={actionClasses}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
