'use client';

import { type ComponentProps, type ReactNode, useState } from 'react';
import { Avatar } from '@/components/atoms/avatar/avatar';
import { Button } from '@/components/atoms/button/button';
import { Heading } from '@/components/atoms/heading/heading';
import { Link } from '@/components/atoms/link/link';
import { Text } from '@/components/atoms/text/text';
import { Composer } from '@/components/molecules/composer/composer';
import { cn } from '@/lib/cn';

export interface CommentItem {
  /** The controls to like, report or delete it. */
  actions?: ReactNode;
  /** Who wrote it. */
  author: { href?: string; name: string; src?: string };
  /** A word beside the name, such as "Author". */
  badge?: ReactNode;
  /** What the person wrote. */
  body: ReactNode;
  /** The time for machines. */
  dateTime?: string;
  /** A stable key, given back when someone answers. */
  id: string;
  /** The answers, oldest first. */
  replies?: readonly CommentItem[];
  /** The time as it is read ("2 hours ago"). */
  time: ReactNode;
}

export interface CommentsLabels {
  /** Closes the field of the answer. */
  cancel: string;
  /** Why the button waits while the field is empty. */
  emptyReason: string;
  /** Names the field of a new comment. */
  field: string;
  /** Opens the field of an answer. */
  reply: string;
  /** Names the field of an answer. */
  replyField: string;
  /** Sends the text. */
  send: string;
}

export interface CommentsProps extends Omit<
  ComponentProps<'section'>,
  'children' | 'onSubmit' | 'title'
> {
  /** Shown when nobody has written yet. */
  empty?: ReactNode;
  /** The comments, in the order shown. */
  items: readonly CommentItem[];
  /** Every text of the controls. */
  labels: CommentsLabels;
  /** How many levels go further in; deeper answers line up with their parent. */
  maxDepth?: number;
  /** Called with an answer; without it there is no button to answer. */
  onReply?: (parentId: string, text: string) => void;
  /** Called with a new comment; without it `signedOut` takes the place of the field. */
  onSubmit?: (text: string) => void;
  /** Whether a text is on its way. */
  pending?: boolean;
  /** A hint in the empty field. */
  placeholder?: string;
  /** What to show to a person who cannot write. */
  signedOut?: ReactNode;
  /** The title of the section. */
  title: ReactNode;
}

/** A conversation under an article: a field to write and the comments with their answers. */
export function Comments({
  className,
  empty,
  items,
  labels,
  maxDepth = 3,
  onReply,
  onSubmit,
  pending = false,
  placeholder,
  signedOut,
  title,
  ...props
}: CommentsProps) {
  const [replyingTo, setReplyingTo] = useState<string>();
  const composer = {
    emptyReason: labels.emptyReason,
    placeholder,
    sendLabel: labels.send,
  };
  const sending = pending ? ({ loading: true, loadingReason: labels.send } as const) : {};

  const renderComment = (item: CommentItem) => {
    const answering = replyingTo === item.id;
    return (
      <article
        aria-label={item.author.name}
        className="grid grid-cols-[auto_minmax(0,1fr)] gap-(--w-gap-md)"
      >
        <span aria-hidden="true">
          <Avatar name={item.author.name} src={item.author.src} />
        </span>
        <div className="grid min-w-0 gap-(--w-gap-xs)">
          <div className="flex flex-wrap items-baseline gap-x-(--w-gap-xs) gap-y-(--w-gap-3xs)">
            <Text asChild variant="label-md">
              <span>
                {item.author.href ? (
                  <Link href={item.author.href}>{item.author.name}</Link>
                ) : (
                  item.author.name
                )}
              </span>
            </Text>
            {item.badge}
            <Text asChild variant="caption" tone="secondary">
              <time dateTime={item.dateTime}>{item.time}</time>
            </Text>
          </div>
          <div className="wrap-anywhere text-fg">{item.body}</div>
          {(onReply || item.actions) && (
            <div className="flex flex-wrap items-center gap-(--w-gap-md)">
              {onReply && (
                <Button
                  aria-expanded={answering}
                  onClick={() => setReplyingTo(answering ? undefined : item.id)}
                  size="sm"
                  variant="ghost"
                >
                  {answering ? labels.cancel : labels.reply}
                </Button>
              )}
              {item.actions}
            </div>
          )}
          {onReply && answering && (
            <Composer
              {...composer}
              {...sending}
              label={labels.replyField}
              onSend={(text) => {
                onReply(item.id, text);
                setReplyingTo(undefined);
              }}
            />
          )}
        </div>
      </article>
    );
  };

  const renderList = (list: readonly CommentItem[], depth: number): ReactNode =>
    list.map((item) => (
      <li key={item.id} className="grid min-w-0 gap-(--w-gap-xl)">
        {renderComment(item)}
        {item.replies && item.replies.length > 0 && (
          <ol
            data-replies={depth + 1 >= maxDepth ? 'flat' : 'nested'}
            className={cn(
              'm-0 grid list-none gap-(--w-gap-xl) p-0',
              depth + 1 < maxDepth &&
                'ms-(--w-gap-xs) border-s border-border ps-(--w-inset-md) @xl:ms-(--w-gap-lg) @xl:ps-(--w-inset-xl)',
            )}
          >
            {renderList(item.replies, depth + 1)}
          </ol>
        )}
      </li>
    ));

  return (
    <section className={cn('@container min-w-0', className)} {...props}>
      <div className="grid gap-(--w-gap-2xl)">
        <Heading level={2} variant="heading-md">
          {title}
        </Heading>
        {onSubmit ? (
          <Composer {...composer} {...sending} label={labels.field} onSend={onSubmit} />
        ) : (
          signedOut
        )}
        {items.length === 0 ? (
          empty
        ) : (
          <ol className="m-0 grid list-none gap-(--w-gap-xl) p-0">{renderList(items, 0)}</ol>
        )}
      </div>
    </section>
  );
}
