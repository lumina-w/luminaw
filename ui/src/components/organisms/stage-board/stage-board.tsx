'use client';

import { ArrowRight, EllipsisVertical } from 'lucide-react';
import { type ComponentProps, type DragEvent, type ReactNode, useState } from 'react';
import { Badge } from '@/components/atoms/badge/badge';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { DropdownMenu } from '@/components/molecules/dropdown-menu/dropdown-menu';
import { cn } from '@/lib/cn';

export interface StageBoardCard {
  /** What the card shows. */
  content: ReactNode;
  /** A stable key, given back when the card moves. */
  id: string;
  /** The name of the card, for its menu. */
  name: string;
}

export interface StageBoardColumn {
  /** The cards, in order. */
  cards: readonly StageBoardCard[];
  /** What shows with no cards. */
  empty?: ReactNode;
  /** A stable key, given back when a card moves here. */
  id: string;
  /** A total under the title. */
  summary?: ReactNode;
  /** The name of the stage. */
  title: string;
}

export interface StageBoardProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The stages, in order. */
  columns: readonly StageBoardColumn[];
  /** Names the board for screen readers. */
  label: string;
  /** Names the menu that moves a card; it goes with `onMove`. */
  moveLabel?: (card: StageBoardCard) => string;
  /** The text of each choice of the menu; it goes with `onMove`. */
  moveToLabel?: (column: StageBoardColumn) => string;
  /** Called when a card changes stage; without it the board is only to look. */
  onMove?: (cardId: string, toColumn: string) => void;
}

/**
 * Cards in columns, one per stage. A card moves by dragging it or with its menu, which is the way
 * for the keyboard. In a narrow container the columns scroll sideways.
 */
export function StageBoard({
  className,
  columns,
  label,
  moveLabel,
  moveToLabel,
  onMove,
  ...props
}: StageBoardProps) {
  const [over, setOver] = useState<string>();
  const movable = onMove !== undefined;

  const drop = (event: DragEvent, column: string) => {
    event.preventDefault();
    setOver(undefined);
    const card = event.dataTransfer.getData('text/plain');
    if (card) onMove?.(card, column);
  };

  return (
    // A named region that takes focus, so the arrow keys scroll it when it is wider than its box.
    <div
      role="region"
      aria-label={label}
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      className={cn(
        'grid min-w-0 snap-x auto-cols-[minmax(16rem,1fr)] grid-flow-col gap-(--w-gap-lg) overflow-x-auto pb-(--w-inset-xs)',
        className,
      )}
      {...props}
    >
      {columns.map((column) => (
        // Dragging is a shortcut for the pointer; the menu of each card does the same.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
        <section
          key={column.id}
          aria-label={column.title}
          data-over={over === column.id || undefined}
          className="grid min-w-0 snap-start grid-rows-[auto_1fr] gap-(--w-gap-md) rounded-(--w-radius-surface) border border-border bg-subtle p-(--w-inset-md) transition-colors duration-(--w-duration-fast) ease-standard data-over:border-link"
          onDragLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null))
              setOver(undefined);
          }}
          onDragOver={(event) => {
            if (!movable) return;
            event.preventDefault();
            setOver(column.id);
          }}
          onDrop={(event) => drop(event, column.id)}
        >
          <div className="grid gap-(--w-gap-3xs)">
            <div className="flex flex-wrap items-center gap-(--w-gap-xs)">
              <Heading level={3} variant="heading-xs">
                {column.title}
              </Heading>
              <Badge variant="subtle">{column.cards.length}</Badge>
            </div>
            {column.summary && (
              <Text asChild variant="caption" tone="secondary">
                <div>{column.summary}</div>
              </Text>
            )}
          </div>
          {column.cards.length === 0 ? (
            column.empty && (
              <Text asChild variant="body-sm" tone="secondary">
                <div className="p-(--w-inset-md)">{column.empty}</div>
              </Text>
            )
          ) : (
            <ul className="m-0 grid list-none content-start gap-(--w-gap-xs) p-0">
              {column.cards.map((card) => (
                // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
                <li
                  key={card.id}
                  className="flex min-w-0 items-start gap-(--w-gap-xs) rounded-(--w-radius-control) border border-border bg-surface p-(--w-inset-md) text-fg [&[draggable=true]]:cursor-grab"
                  draggable={movable}
                  onDragStart={(event) => {
                    event.dataTransfer.setData('text/plain', card.id);
                    event.dataTransfer.effectAllowed = 'move';
                  }}
                >
                  <div className="min-w-0 flex-1 wrap-anywhere">{card.content}</div>
                  {movable && moveLabel && moveToLabel && (
                    <DropdownMenu
                      align="end"
                      className="-me-2 -mt-2 flex-none"
                      icon={EllipsisVertical}
                      iconOnly
                      items={columns
                        .filter((target) => target.id !== column.id)
                        .map((target) => ({
                          icon: ArrowRight,
                          label: moveToLabel(target),
                          onSelect: () => onMove(card.id, target.id),
                        }))}
                      label={moveLabel(card)}
                    />
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
