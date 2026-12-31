'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Button } from '@/components/atoms/button/button';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface FilterToolbarProps extends Omit<ComponentProps<'div'>, 'children' | 'role'> {
  /** The buttons at the end, such as the one that creates. */
  actions?: ReactNode;
  /** The text of the button that removes the filters; it goes with `onClear`. */
  clearLabel?: string;
  /** The filters, in order: a Select, a DateInput or a SegmentedFilter. */
  filters?: ReactNode;
  /** Names the group for screen readers, such as "Filter the clients". */
  label: string;
  /** Called to remove every filter; pass it only while there is one. */
  onClear?: () => void;
  /** A SearchField. */
  search?: ReactNode;
  /** How many results there are, announced when it changes. */
  summary?: ReactNode;
  /** The switch between list and board, before the buttons. */
  view?: ReactNode;
}

/** What goes over a list: search, filters, view, buttons and the number of results. */
export function FilterToolbar({
  actions,
  className,
  clearLabel,
  filters,
  label,
  onClear,
  search,
  summary,
  view,
  ...props
}: FilterToolbarProps) {
  const clear = onClear && clearLabel;
  return (
    <div role="group" aria-label={label} className={cn('@container min-w-0', className)} {...props}>
      <div className="flex flex-wrap items-end gap-(--w-gap-md)">
        {search && (
          <div className="min-w-0 basis-full @4xl:shrink @4xl:basis-(--w-layout-rail)">
            {search}
          </div>
        )}
        {filters && (
          <div className="flex min-w-0 flex-auto flex-wrap items-end gap-(--w-gap-md) *:min-w-0">
            {filters}
          </div>
        )}
        {(view || actions) && (
          <div className="ms-auto flex flex-wrap items-end gap-(--w-gap-xs)">
            {view}
            {actions}
          </div>
        )}
        {(summary || clear) && (
          <div className="flex min-h-touch basis-full flex-wrap items-center justify-between gap-(--w-gap-xs)">
            <Text asChild variant="body-sm" tone="secondary">
              <div role="status">{summary}</div>
            </Text>
            {clear && (
              <Button onClick={() => onClear()} size="sm" variant="ghost">
                {clearLabel}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
