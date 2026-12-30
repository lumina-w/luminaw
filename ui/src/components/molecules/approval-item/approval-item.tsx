import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/atoms/button';
import { Heading, type HeadingLevel } from '@/components/atoms/heading';
import { Text } from '@/components/atoms/text';
import { Card } from '@/components/molecules/card/card';
import { cn } from '@/lib/cn';

export interface ApprovalItemProps {
  title: ReactNode;
  /** Who asks: a Byline or a name. */
  requester?: ReactNode;
  /** What changes, in a sentence or a diff. */
  summary?: ReactNode;
  /** Amount, dates, product. */
  meta?: ReactNode;
  /** A status badge; once decided, it replaces the buttons. */
  status?: ReactNode;
  /** Pending: shows the approve and reject buttons. */
  pending: boolean;
  approveLabel: string;
  rejectLabel: string;
  onApprove?: () => void;
  onReject?: () => void;
  /** The decision being sent. */
  deciding?: 'approve' | 'reject';
  decidingLabel?: string;
  level?: HeadingLevel;
  /** Extra content: the full proposal, the expense receipt. */
  children?: ReactNode;
  className?: string;
}

/** A change that waits on someone: who asks, what changes, approve or reject. */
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
}: ApprovalItemProps) {
  return (
    <Card asChild className={cn('w-approval-item', className)}>
      <article>
        <div className="w-approval-item__head">
          <Heading level={level} variant="heading-xs">
            {title}
          </Heading>
          {status}
        </div>
        {requester && <div className="w-approval-item__requester">{requester}</div>}
        {summary && <Text variant="body-sm">{summary}</Text>}
        {meta && <div className="w-approval-item__meta">{meta}</div>}
        {children}
        {pending && (
          <div className="w-approval-item__actions">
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
