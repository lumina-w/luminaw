import type { LucideIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type TimelineTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface TimelineItem {
  /** Who acted: an Avatar or a name. */
  actor?: ReactNode;
  /** The time for machines, in `<time datetime>`. */
  dateTime?: string;
  /** What happened, in a sentence. */
  description?: ReactNode;
  /** A Lucide icon in the marker. */
  icon?: LucideIcon;
  /** A stable key. */
  id: string;
  /** The time as it is read ("Today, 10:00"). */
  time: ReactNode;
  /** What happened, in a few words. */
  title: ReactNode;
  /** The colour of the marker; the title says the same in words. */
  tone?: TimelineTone;
}

export interface TimelineProps extends Omit<ComponentProps<'ol'>, 'children'> {
  /** The events, in the order they are read. */
  items: readonly TimelineItem[];
  /** Names the list ("Incident history"). */
  label: string;
}

const markerClasses: Record<TimelineTone, string> = {
  neutral: 'text-fg-muted',
  info: 'text-(--w-color-status-info)',
  success: 'text-(--w-color-status-success)',
  warning: 'text-(--w-color-status-warning)',
  danger: 'text-(--w-color-status-danger)',
};

/** Events in order: incidents, activity, follow-ups. Each marker takes its tone. */
export function Timeline({ className, items, label, ...props }: TimelineProps) {
  return (
    <ol aria-label={label} className={cn('m-0 grid w-full list-none p-0', className)} {...props}>
      {items.map((item) => (
        <li
          key={item.id}
          data-tone={item.tone ?? 'neutral'}
          className="relative grid grid-cols-[var(--w-size-icon-lg)_minmax(0,1fr)] gap-(--w-gap-md) pb-(--w-inset-xl) not-last:before:absolute not-last:before:inset-y-0 not-last:before:start-[calc(var(--w-size-icon-lg)/2)] not-last:before:mt-(--w-size-icon-lg) not-last:before:border-s not-last:before:border-border not-last:before:content-['']"
        >
          <span
            aria-hidden="true"
            className={cn(
              'grid size-(--w-size-icon-lg) place-items-center rounded-(--w-radius-round) border-(length:--w-border-width-thick) border-current bg-surface',
              markerClasses[item.tone ?? 'neutral'],
            )}
          >
            {item.icon && <Icon icon={item.icon} className="size-3" />}
          </span>
          <div className="grid min-w-0 content-start gap-(--w-gap-3xs)">
            <div className="flex flex-wrap items-baseline justify-between gap-x-(--w-gap-md) gap-y-(--w-gap-3xs)">
              <Text asChild variant="label-md">
                <span>{item.title}</span>
              </Text>
              <Text asChild variant="caption" tone="secondary">
                <time dateTime={item.dateTime}>{item.time}</time>
              </Text>
            </div>
            {item.actor && <div className="text-body-sm">{item.actor}</div>}
            {item.description && (
              <Text asChild variant="body-sm" tone="secondary">
                <div>{item.description}</div>
              </Text>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
