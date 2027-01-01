import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ListingPageProps extends ComponentProps<'div'> {
  /** What follows the list, in the whole width: a Newsletter or a ContactBand. */
  after?: ReactNode;
  /** The cards or the rows. */
  children: ReactNode;
  /** One item to highlight over the list. */
  featured?: ReactNode;
  /** The title, usually a PageHeader. */
  header?: ReactNode;
  /** The pages of the list, usually a Pagination. */
  pagination?: ReactNode;
  /** Keeps the filters in view under the bar of the site. */
  stickyToolbar?: boolean;
  /** The filters and the order. */
  toolbar?: ReactNode;
}

/** Items to look through: a home page, a category or a search. */
export function ListingPage({
  after,
  children,
  className,
  featured,
  header,
  pagination,
  stickyToolbar = false,
  toolbar,
  ...props
}: ListingPageProps) {
  return (
    <div className={cn('grid min-w-0 grid-cols-1 gap-(--w-gap-2xl)', className)} {...props}>
      {header}
      {featured && <div data-part="featured">{featured}</div>}
      {toolbar && (
        <div
          data-part="toolbar"
          data-sticky={stickyToolbar || undefined}
          className={cn(
            'min-w-0',
            stickyToolbar &&
              'sticky top-(--w-layout-header-height) z-(--w-z-index-raised) bg-canvas py-(--w-inset-md)',
          )}
        >
          {toolbar}
        </div>
      )}
      <div data-part="items" className="grid grid-cols-1 gap-(--w-gap-2xl)">
        {children}
      </div>
      {pagination && (
        <div data-part="pagination" className="flex justify-center">
          {pagination}
        </div>
      )}
      {after && (
        <div data-part="after" className="grid grid-cols-1 gap-(--w-layout-section-compact)">
          {after}
        </div>
      )}
    </div>
  );
}
