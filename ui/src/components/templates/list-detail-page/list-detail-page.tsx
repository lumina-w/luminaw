import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ListDetailPageProps extends ComponentProps<'div'> {
  /** The records: a RecordList, a DataTable or cards. */
  children: ReactNode;
  /** The record chosen; it goes beside the list, or under it when there is no room. */
  detail?: ReactNode;
  /** Names the detail for screen readers, such as "Client chosen". */
  detailLabel?: string;
  /** The title and the button to create, usually a PageHeader. */
  header?: ReactNode;
  /** The pages of the list, usually a Pagination. */
  pagination?: ReactNode;
  /** The search and the filters. */
  toolbar?: ReactNode;
}

/** Records with their filters and the one chosen beside them. */
export function ListDetailPage({
  children,
  className,
  detail,
  detailLabel,
  header,
  pagination,
  toolbar,
  ...props
}: ListDetailPageProps) {
  return (
    <div
      className={cn('@container grid min-w-0 grid-cols-1 gap-(--w-gap-2xl)', className)}
      {...props}
    >
      {header}
      {toolbar && (
        <div
          data-part="toolbar"
          className="flex flex-wrap items-end gap-(--w-gap-md) *:min-w-0 *:flex-auto"
        >
          {toolbar}
        </div>
      )}
      <div
        data-part="body"
        className={cn(
          'grid min-w-0 grid-cols-1 content-start gap-(--w-gap-lg)',
          Boolean(detail) && '@4xl:grid-cols-2 @4xl:items-start',
        )}
      >
        <div className="grid min-w-0 grid-cols-1 content-start gap-(--w-gap-lg)">
          {children}
          {pagination && (
            <div data-part="pagination" className="flex justify-center">
              {pagination}
            </div>
          )}
        </div>
        {detail && (
          <aside
            aria-label={detailLabel}
            className="min-w-0 @4xl:sticky @4xl:top-[calc(var(--w-layout-header-height)+var(--w-offset-lg))]"
          >
            {detail}
          </aside>
        )}
      </div>
    </div>
  );
}
