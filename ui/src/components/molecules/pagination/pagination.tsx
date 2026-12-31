'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ComponentProps } from 'react';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface PaginationProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /** Why the previous button is disabled on the first page. */
  firstPageReason: string;
  /** What the pages belong to, such as "Pages of clients". */
  label: string;
  /** Why the next button is disabled on the last page. */
  lastPageReason: string;
  /** The name of the next button, a chevron with no text. */
  nextLabel: string;
  /** Called with the page the person asks for, from 1. */
  onPageChange: (page: number) => void;
  /** The page on display, from 1; the product owns it. */
  page: number;
  /** How many pages there are; with one or none, nothing shows. */
  pageCount: number;
  /** The name of the button of a page, such as "Page 3". */
  pageLabel: (page: number) => string;
  /** The name of the previous button, a chevron with no text. */
  previousLabel: string;
  /** Where the person is, such as "Page 2 of 5": announced on a change, seen where numbers do not fit. */
  status: string;
}

type Slot = number | 'gap-end' | 'gap-start';

/** At most seven places, so the row keeps its width: the ends, the page and its neighbours. */
function slotsOf(page: number, pageCount: number): Slot[] {
  const range = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, index) => from + index);
  if (pageCount <= 7) return range(1, pageCount);
  if (page <= 4) return [...range(1, 5), 'gap-end', pageCount];
  if (page >= pageCount - 3) return [1, 'gap-start', ...range(pageCount - 4, pageCount)];
  return [1, 'gap-start', page - 1, page, page + 1, 'gap-end', pageCount];
}

/**
 * The pages of a list that shows one at a time. In a narrow container the numbers give way to the
 * status. An end keeps its button reachable and says why it goes no further.
 */
export function Pagination({
  className,
  firstPageReason,
  label,
  lastPageReason,
  nextLabel,
  onPageChange,
  page,
  pageCount,
  pageLabel,
  previousLabel,
  status,
  ...props
}: PaginationProps) {
  if (pageCount <= 1) return null;
  const end = (reached: boolean, reason: string) =>
    reached
      ? ({ disabled: true, disabledReason: reason } as const)
      : ({ disabled: false } as const);
  return (
    <nav aria-label={label} className={cn('@container w-full', className)} {...props}>
      <div className="flex items-center justify-center gap-2">
        <IconButton
          {...end(page <= 1, firstPageReason)}
          aria-label={previousLabel}
          icon={ChevronLeft}
          onClick={() => onPageChange(page - 1)}
          variant="secondary"
        />
        <ol className="m-0 hidden list-none items-center gap-2 p-0 @lg:flex">
          {slotsOf(page, pageCount).map((slot) =>
            typeof slot === 'number' ? (
              <li key={slot}>
                <button
                  type="button"
                  aria-current={slot === page ? 'page' : undefined}
                  aria-label={pageLabel(slot)}
                  className={cn(
                    'inline-flex min-h-touch min-w-touch cursor-pointer items-center justify-center rounded-control border px-2 font-body text-body-sm tabular-nums transition-colors duration-(--w-duration-base) ease-standard',
                    slot === page
                      ? 'border-action bg-action text-on-action'
                      : 'border-border bg-transparent text-fg hover:bg-subtle hover:text-link',
                  )}
                  onClick={() => {
                    if (slot !== page) onPageChange(slot);
                  }}
                >
                  {slot}
                </button>
              </li>
            ) : (
              <li
                key={slot}
                aria-hidden="true"
                className="inline-flex min-w-touch items-center justify-center text-fg-muted"
              >
                …
              </li>
            ),
          )}
        </ol>
        <Text asChild variant="body-sm" tone="secondary" className="px-2 tabular-nums @lg:sr-only">
          <span role="status">{status}</span>
        </Text>
        <IconButton
          {...end(page >= pageCount, lastPageReason)}
          aria-label={nextLabel}
          icon={ChevronRight}
          onClick={() => onPageChange(page + 1)}
          variant="secondary"
        />
      </div>
    </nav>
  );
}
