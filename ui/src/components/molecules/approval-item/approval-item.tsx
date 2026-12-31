import { Check } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Button } from '@/components/atoms/button/button';
import { Heading, type HeadingLevel } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { Card } from '@/components/molecules/card/card';
import { cn } from '@/lib/cn';

export interface ApprovalItemProps extends Omit<ComponentProps<'article'>, 'title'> {
  /** What is asked, in a few words. */
  title: ReactNode;
  /** Who asks: a Byline or a name. */
  requester?: ReactNode;
  /** What changes, in a sentence or a diff. */
  summary?: ReactNode;
  /** The facts that decide it: an amount, a date, a product. */
  meta?: ReactNode;
  /** A status badge; once decided, it replaces the buttons. */
  status?: ReactNode;
  /** Pending: shows the approve and reject buttons. */
  pending: boolean;
  /** The text of the button that approves. */
  approveLabel: string;
  /** The text of the button that rejects. */
  rejectLabel: string;
  /** Called when the person approves. */
  onApprove?: () => void;
  /** Called when the person rejects. */
  onReject?: () => void;
  /** The decision being sent: its button loads and the other one waits. */
  deciding?: 'approve' | 'reject';
  /** Why both buttons wait while a decision is sent, such as "Sending the decision". */
  decidingLabel?: string;
  /** The level of the heading, from the outline of the page. */
  level?: HeadingLevel;
  /** More content, such as the whole proposal or a receipt. */
  children?: ReactNode;
}

/** A change that waits for a decision: who asks, what changes, and approve or reject. */
export function ApprovalItem({
  title,
  requester,
  summary,
  meta,
  status,
  pending,
  approveLabel,
  rejectLabel,
  onApprove,
  onReject,
  deciding,
  decidingLabel,
  level = 3,
  children,
  className,
  ...props
}: ApprovalItemProps) {
  return (
    <Card asChild className={cn('grid gap-3', className)}>
      <article {...props}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Heading level={level} variant="heading-xs">
            {title}
          </Heading>
          {status}
        </div>
        {requester && <div>{requester}</div>}
        {summary && <Text variant="body-sm">{summary}</Text>}
        {meta && <div className="flex flex-wrap items-center gap-2">{meta}</div>}
        {children}
        {pending && (
          <div className="flex flex-wrap-reverse items-center gap-2">
            <Button
              type="button"
              variant="dangerGhost"
              size="sm"
              onClick={onReject}
              loading={deciding === 'reject'}
              loadingReason={decidingLabel ?? rejectLabel}
              disabled={deciding === 'approve'}
              disabledReason={decidingLabel ?? ''}
            >
              {rejectLabel}
            </Button>
            <Button
              type="button"
              icon={Check}
              size="sm"
              onClick={onApprove}
              loading={deciding === 'approve'}
              loadingReason={decidingLabel ?? approveLabel}
              disabled={deciding === 'reject'}
              disabledReason={decidingLabel ?? ''}
            >
              {approveLabel}
            </Button>
          </div>
        )}
      </article>
    </Card>
  );
}
