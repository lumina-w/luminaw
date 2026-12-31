'use client';

// Each part of the table says its role, because its display changes with the width.
/* eslint-disable jsx-a11y/no-interactive-element-to-noninteractive-role */

import { ChevronDown, ChevronsUpDown, ChevronUp } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Checkbox } from '@/components/atoms/checkbox/checkbox';
import { Icon } from '@/components/atoms/icon/icon';
import { Text } from '@/components/atoms/text/text';
import { VisuallyHidden } from '@/components/atoms/visually-hidden/visually-hidden';
import { cn } from '@/lib/cn';

export type SortDirection = 'ascending' | 'descending';

export interface DataTableSort {
  /** The id of the column. */
  column: string;
  /** From low to high, or the other way round. */
  direction: SortDirection;
}

export interface DataTableColumn<Row> {
  /** `end` for figures and money. */
  align?: 'end' | 'start';
  /** What the cell shows. */
  cell: (row: Row) => ReactNode;
  /** The title of the column; in a narrow table it goes over each value. */
  header: string;
  /** A stable key, given back when people sort. */
  id: string;
  /** The name of the record: in a narrow table it is the title of the card. */
  primary?: boolean;
  /** Makes the title a button that sorts. */
  sortable?: boolean;
}

export interface DataTableSelection {
  /** Names the box that selects every row. */
  allLabel: string;
  /** Called with the keys that stay selected. */
  onChange: (selected: string[]) => void;
  /** Names the box of a row. */
  rowLabel: (key: string) => string;
  /** The keys of the rows selected. */
  selected: readonly string[];
}

export interface DataTableProps<Row> extends Omit<ComponentProps<'div'>, 'children'> {
  /** Names the column of the actions for screen readers. */
  actionsLabel?: string;
  /** Shows the title over the table; without it only screen readers have it. */
  captioned?: boolean;
  /** The columns, in order. */
  columns: readonly DataTableColumn<Row>[];
  /** What shows with no rows, usually an EmptyState. */
  empty?: ReactNode;
  /** What goes under the table, usually a Pagination. */
  footer?: ReactNode;
  /** The title of the table. */
  label: string;
  /** Called with the new order; the product sorts the rows. */
  onSortChange?: (sort: DataTableSort) => void;
  /** The buttons or the menu of each row. */
  rowActions?: (row: Row) => ReactNode;
  /** A stable key for each row. */
  rowKey: (row: Row) => string;
  /** The rows, already in order. */
  rows: readonly Row[];
  /** Adds a box to select each row. */
  selection?: DataTableSelection;
  /** The order the rows have now. */
  sort?: DataTableSort;
}

const sortIcons = { ascending: ChevronUp, descending: ChevronDown, none: ChevronsUpDown };

const headClasses =
  'px-(--w-inset-lg) py-(--w-inset-md) text-start align-middle text-label-sm whitespace-nowrap text-fg-muted uppercase';

// Narrow, a row is a card of three columns: the box, the name and the menu, with the rest below.
const cellClasses =
  'col-span-full grid min-w-0 justify-items-start gap-(--w-gap-3xs) @2xl:table-cell @2xl:px-(--w-inset-lg) @2xl:py-(--w-inset-md) @2xl:align-middle';

/**
 * Records in rows and columns, to compare and to act on. In a narrow container each row becomes a
 * card, so nothing scrolls sideways.
 */
export function DataTable<Row>({
  actionsLabel,
  captioned = false,
  className,
  columns,
  empty,
  footer,
  label,
  onSortChange,
  rowActions,
  rowKey,
  rows,
  selection,
  sort,
  ...props
}: DataTableProps<Row>) {
  const keys = rows.map(rowKey);
  const chosen = new Set(selection?.selected);
  const allChosen = keys.length > 0 && keys.every((key) => chosen.has(key));

  const toggle = (key: string) => {
    const next = new Set(chosen);
    if (!next.delete(key)) next.add(key);
    selection?.onChange([...next]);
  };

  // A display other than the one of a table drops its roles in some browsers, so each has its own.
  return (
    <div
      className={cn('@container grid min-w-0 grid-cols-1 gap-(--w-gap-lg)', className)}
      {...props}
    >
      <div
        role="region"
        aria-label={label}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="@2xl:overflow-x-auto @2xl:rounded-(--w-radius-surface) @2xl:border @2xl:border-border @2xl:bg-surface"
      >
        <table
          role="table"
          className="grid w-full border-collapse gap-(--w-gap-md) font-body text-body-md text-fg @2xl:table"
        >
          <caption
            className={
              captioned
                ? 'text-start font-display text-heading-xs @2xl:p-(--w-inset-lg)'
                : undefined
            }
          >
            {captioned ? label : <VisuallyHidden>{label}</VisuallyHidden>}
          </caption>
          <thead className="hidden @2xl:table-header-group">
            <tr role="row" className="border-b border-border">
              {selection && (
                <th role="columnheader" scope="col" className="w-px py-0 ps-(--w-inset-lg) pe-0">
                  <Checkbox
                    checked={allChosen}
                    onChange={() => selection.onChange(allChosen ? [] : keys)}
                  >
                    <VisuallyHidden>{selection.allLabel}</VisuallyHidden>
                  </Checkbox>
                </th>
              )}
              {columns.map((column) => {
                const sorted = sort?.column === column.id ? sort.direction : 'none';
                const sortable = column.sortable && onSortChange;
                return (
                  <th
                    key={column.id}
                    role="columnheader"
                    scope="col"
                    aria-sort={sortable ? sorted : undefined}
                    className={cn(headClasses, column.align === 'end' && 'text-end')}
                  >
                    {sortable ? (
                      <button
                        type="button"
                        className={cn(
                          'inline-flex min-h-6 cursor-pointer items-center gap-(--w-gap-3xs) border-0 bg-transparent p-0 text-inherit uppercase [font:inherit] [letter-spacing:inherit] hover:text-link-hover',
                          sorted !== 'none' && 'text-link',
                        )}
                        onClick={() =>
                          onSortChange({
                            column: column.id,
                            direction: sorted === 'ascending' ? 'descending' : 'ascending',
                          })
                        }
                      >
                        {column.header}
                        <Icon icon={sortIcons[sorted]} size="sm" />
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
              {rowActions && (
                <th role="columnheader" scope="col" className="w-px">
                  <VisuallyHidden>{actionsLabel}</VisuallyHidden>
                </th>
              )}
            </tr>
          </thead>
          {rows.length > 0 && (
            <tbody className="grid grid-cols-1 gap-(--w-gap-md) @2xl:table-row-group">
              {rows.map((row) => {
                const key = rowKey(row);
                return (
                  <tr
                    key={key}
                    role="row"
                    data-selected={chosen.has(key) || undefined}
                    className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-y-(--w-gap-xs) rounded-(--w-radius-surface) border border-border bg-surface p-(--w-inset-lg) transition-colors duration-(--w-duration-fast) ease-standard hover:bg-canvas data-selected:bg-canvas @2xl:table-row @2xl:border-0 @2xl:not-last:border-b"
                  >
                    {selection && (
                      <td
                        role="cell"
                        className="col-start-1 row-start-1 self-center pe-(--w-inset-md) @2xl:w-px @2xl:py-0 @2xl:ps-(--w-inset-lg) @2xl:pe-0 @2xl:align-middle"
                      >
                        <Checkbox checked={chosen.has(key)} onChange={() => toggle(key)}>
                          <VisuallyHidden>{selection.rowLabel(key)}</VisuallyHidden>
                        </Checkbox>
                      </td>
                    )}
                    {columns.map((column) => (
                      <td
                        key={column.id}
                        role="cell"
                        className={cn(
                          cellClasses,
                          column.align === 'end' &&
                            'tabular-nums @2xl:text-end @2xl:whitespace-nowrap',
                          column.primary &&
                            'col-start-2 col-end-3 row-start-1 self-center [font-weight:var(--w-font-label-md-weight)]',
                        )}
                      >
                        {!column.primary && (
                          <Text asChild variant="caption" tone="secondary" className="@2xl:hidden">
                            <span data-cell-label="">{column.header}</span>
                          </Text>
                        )}
                        {column.cell(row)}
                      </td>
                    ))}
                    {rowActions && (
                      <td
                        role="cell"
                        className="col-start-3 row-start-1 self-start ps-(--w-inset-md) @2xl:w-px @2xl:px-(--w-inset-lg) @2xl:py-0 @2xl:text-end @2xl:align-middle @2xl:whitespace-nowrap"
                      >
                        {rowActions(row)}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          )}
        </table>
      </div>
      {rows.length === 0 && empty}
      {footer && (
        <div className="flex flex-wrap items-center justify-center gap-(--w-gap-md)">{footer}</div>
      )}
    </div>
  );
}
