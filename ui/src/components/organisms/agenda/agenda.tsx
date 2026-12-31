import type { ComponentProps, ReactNode } from 'react';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type AgendaTone = 'danger' | 'info' | 'neutral' | 'success' | 'warning';

export interface AgendaItem {
  /** The buttons of the item. */
  actions?: ReactNode;
  /** The time for machines. */
  dateTime?: string;
  /** What to do or to remember. */
  description?: ReactNode;
  /** A stable key. */
  id: string;
  /** The person, the channel or the stage. */
  meta?: ReactNode;
  /** The state in words, usually a badge. */
  status?: ReactNode;
  /** The time as it is read, or "All day". */
  time?: ReactNode;
  /** What it is. */
  title: ReactNode;
  /** The colour of the bar; say the same in `status`. */
  tone?: AgendaTone;
}

export interface AgendaDay {
  /** The date for machines. */
  dateTime?: string;
  /** What shows in a day with nothing. */
  empty?: ReactNode;
  /** A stable key. */
  id: string;
  /** What there is that day, in order. */
  items: readonly AgendaItem[];
  /** The day as it is read: "Today" or "Thursday 12". */
  label: ReactNode;
}

export interface AgendaProps extends Omit<ComponentProps<'section'>, 'children'> {
  /** The days, in order. */
  days: readonly AgendaDay[];
  /** The level of the title of each day. */
  headingLevel?: 2 | 3 | 4;
  /** Names the agenda for screen readers. */
  label: string;
}

const toneClasses: Record<AgendaTone, string> = {
  danger: 'border-s-danger',
  info: 'border-s-info',
  neutral: 'border-s-transparent',
  success: 'border-s-success',
  warning: 'border-s-warning',
};

/** What there is to do, grouped by day: calls, meetings and deliveries. */
export function Agenda({ className, days, headingLevel = 3, label, ...props }: AgendaProps) {
  return (
    <section
      aria-label={label}
      className={cn('@container grid min-w-0 gap-(--w-gap-2xl)', className)}
      {...props}
    >
      {days.map((day) => (
        <div key={day.id} className="grid min-w-0 gap-(--w-gap-md)">
          <Heading level={headingLevel} variant="label-md" tone="secondary" className="uppercase">
            {day.dateTime ? <time dateTime={day.dateTime}>{day.label}</time> : day.label}
          </Heading>
          {day.items.length === 0 ? (
            day.empty && (
              <Text asChild variant="body-sm" tone="secondary">
                <div>{day.empty}</div>
              </Text>
            )
          ) : (
            <ul className="m-0 grid list-none rounded-(--w-radius-surface) border border-border bg-surface p-0">
              {day.items.map((item) => (
                <li
                  key={item.id}
                  data-tone={item.tone ?? 'neutral'}
                  className={cn(
                    'grid grid-cols-[minmax(0,1fr)_auto] items-start gap-(--w-gap-md) border-s-(length:--w-border-width-bar) border-t-border p-(--w-inset-lg) not-first:border-t first:rounded-ss-(--w-radius-surface) last:rounded-es-(--w-radius-surface) @lg:grid-cols-[4.5rem_minmax(0,1fr)_auto]',
                    toneClasses[item.tone ?? 'neutral'],
                  )}
                >
                  <Text
                    asChild
                    variant="meta"
                    tone="secondary"
                    className={cn(
                      'col-span-full pt-(--w-inset-4xs) @lg:col-span-1',
                      !item.time && 'hidden @lg:block',
                    )}
                  >
                    <div>{item.time && <time dateTime={item.dateTime}>{item.time}</time>}</div>
                  </Text>
                  <div className="grid min-w-0 gap-(--w-gap-3xs)">
                    <div className="flex flex-wrap items-center gap-x-(--w-gap-xs) gap-y-(--w-gap-3xs)">
                      <Text asChild variant="label-md">
                        <span>{item.title}</span>
                      </Text>
                      {item.status}
                    </div>
                    {item.meta && (
                      <Text asChild variant="caption" tone="secondary">
                        <div>{item.meta}</div>
                      </Text>
                    )}
                    {item.description && (
                      <Text asChild variant="body-sm">
                        <div>{item.description}</div>
                      </Text>
                    )}
                  </div>
                  {item.actions && <div className="flex gap-(--w-gap-xs)">{item.actions}</div>}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}
