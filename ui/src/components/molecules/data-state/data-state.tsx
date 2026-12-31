import type { ComponentProps, ReactNode } from 'react';
import { Spinner } from '@/components/atoms/spinner/spinner';
import { EmptyState } from '@/components/molecules/empty-state/empty-state';
import { Notice } from '@/components/molecules/notice/notice';
import { cn } from '@/lib/cn';

export type DataStatus = 'empty' | 'error' | 'loading' | 'ready';

export interface DataStateMessage {
  /** A button: try again, create the first one or clear the filters. */
  action?: ReactNode;
  /** What to do about it. */
  description?: ReactNode;
  /** What happened, in one line. */
  title: ReactNode;
}

export interface DataStateProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** The data; it shows only when `status` is `ready`. */
  children?: ReactNode;
  /** The message when there is nothing to show. */
  empty: DataStateMessage;
  /** The message when the data could not load. */
  error: DataStateMessage;
  /** A skeleton of the content, in the place of the spinner. */
  loading?: ReactNode;
  /** What is loading, for assistive technology, such as "Loading the clients". */
  loadingLabel: string;
  /** What shows now: the wait, the failure, the lack of data or the data. */
  status: DataStatus;
}

/** Chooses among the wait, the failure, the lack of data and the data, the same on every screen. */
export function DataState({
  children,
  className,
  empty,
  error,
  loading,
  loadingLabel,
  status,
  ...props
}: DataStateProps) {
  if (status === 'ready') return <>{children}</>;
  return (
    <div
      data-data-state={status}
      aria-busy={status === 'loading' || undefined}
      className={cn('grid', status === 'error' ? '' : 'justify-items-center py-8', className)}
      {...props}
    >
      {status === 'loading' && (loading ?? <Spinner label={loadingLabel} />)}
      {status === 'error' && (
        <Notice title={error.title} tone="danger">
          {error.description}
          {error.action && <div className="mt-3">{error.action}</div>}
        </Notice>
      )}
      {status === 'empty' && (
        <EmptyState action={empty.action} description={empty.description} title={empty.title} />
      )}
    </div>
  );
}
