'use client';

import { type ComponentProps, type ReactNode, useEffect, useRef } from 'react';
import { Avatar } from '@/components/atoms/avatar/avatar';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface ConversationMessage {
  /** Who wrote it. */
  author: string;
  /** The address of the photo; without it the avatar shows the initials. */
  avatarSrc?: string;
  /** What it says; its line breaks stay. */
  body: ReactNode;
  /** The time for machines. */
  dateTime?: string;
  /** A stable key. */
  id: string;
  /** Whether the person signed in wrote it; it goes on the other side. */
  own?: boolean;
  /** Whether it arrived, or why it did not. */
  status?: ReactNode;
  /** The time as it is read. */
  time: ReactNode;
}

export interface ConversationProps extends Omit<ComponentProps<'section'>, 'children'> {
  /** The field to write, usually a Composer. */
  composer?: ReactNode;
  /** What shows with no messages. */
  empty?: ReactNode;
  /** Names the conversation for screen readers. */
  label: string;
  /** The messages, oldest first. */
  messages: readonly ConversationMessage[];
  /** That the other side is writing, after the last message. */
  typing?: ReactNode;
}

/** Messages between two sides, with the ones of the person at the end and a field to answer. */
export function Conversation({
  className,
  composer,
  empty,
  label,
  messages,
  typing,
  ...props
}: ConversationProps) {
  const log = useRef<HTMLDivElement>(null);
  const last = messages.at(-1)?.id;

  // A new message shows at the end. Only the log scrolls, never the page.
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [last]);

  return (
    <section
      aria-label={label}
      className={cn(
        'grid min-h-0 min-w-0 grid-rows-[minmax(0,1fr)_auto] gap-(--w-gap-md)',
        className,
      )}
      {...props}
    >
      <div
        ref={log}
        role="log"
        aria-label={label}
        // It takes the focus, so the arrow keys scroll a long conversation.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="grid min-h-0 content-start gap-(--w-gap-md) overflow-y-auto"
      >
        {messages.length === 0 && empty}
        {messages.map((message) => (
          <article
            key={message.id}
            aria-label={message.author}
            data-own={message.own || undefined}
            className="flex max-w-[min(90%,var(--w-layout-reading))] items-end gap-(--w-gap-xs) data-own:justify-self-end"
          >
            {!message.own && (
              <span aria-hidden="true" className="flex-none">
                <Avatar name={message.author} size="sm" src={message.avatarSrc} />
              </span>
            )}
            <div
              className={cn(
                'grid min-w-0 gap-(--w-gap-3xs) rounded-(--w-radius-surface) border p-(--w-inset-md) wrap-anywhere',
                message.own ? 'border-transparent bg-accent-subtle' : 'border-border bg-surface',
              )}
            >
              <div className="flex flex-wrap items-baseline gap-(--w-gap-xs)">
                <Text asChild variant="label-sm">
                  <span>{message.author}</span>
                </Text>
                <Text asChild variant="caption" tone="secondary">
                  <time dateTime={message.dateTime}>{message.time}</time>
                </Text>
              </div>
              <Text asChild>
                <div className="whitespace-pre-wrap">{message.body}</div>
              </Text>
              {message.status && (
                <Text asChild variant="caption" tone="secondary">
                  <div>{message.status}</div>
                </Text>
              )}
            </div>
          </article>
        ))}
        {typing && (
          <Text asChild variant="caption" tone="secondary">
            <div>{typing}</div>
          </Text>
        )}
      </div>
      {composer && <div className="min-w-0">{composer}</div>}
    </section>
  );
}
