'use client';

import { type ComponentProps, type KeyboardEvent, type ReactNode, useRef, useState } from 'react';
import {
  Disclosure,
  type DisclosureHeadingLevel,
  type DisclosureIndicator,
} from '@/components/molecules/disclosure/disclosure';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';

export type AccordionItem = DisabledState & {
  /** What the item shows when open. */
  content: ReactNode;
  /** The id of the item, unique in the page. */
  id: string;
  /** A short fact after the text. */
  meta?: ReactNode;
  /** The visible text of its button. */
  summary: ReactNode;
};

export interface AccordionProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'defaultValue' | 'onChange'
> {
  /** The items open from the start when the accordion keeps its own state. */
  defaultValue?: string | string[];
  /** Wraps each button in a heading of this level. */
  headingLevel?: DisclosureHeadingLevel;
  /** The icon at the end of each item: a chevron, or a plus for questions. */
  indicator?: DisclosureIndicator;
  /** The items, in order. */
  items: AccordionItem[];
  /** Lets several items stay open at once. */
  multiple?: boolean;
  /** Called with the ids of the open items when the person opens or closes one. */
  onValueChange?: (openIds: string[]) => void;
  /** The open items when the product owns the state; pair it with `onValueChange`. */
  value?: string | string[];
}

const toList = (value: string | string[] | undefined) =>
  value === undefined ? [] : [value].flat();

/** A list of disclosures that opens one at a time, or several with `multiple`. */
export function Accordion({
  className,
  defaultValue,
  headingLevel,
  indicator = 'caret',
  items,
  multiple = false,
  onValueChange,
  value,
  ...props
}: AccordionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [own, setOwn] = useState(() => toList(defaultValue));
  const openIds = value === undefined ? own : toList(value);

  const change = (id: string, open: boolean) => {
    const others = multiple ? openIds.filter((item) => item !== id) : [];
    const next = open ? [...others, id] : others;
    setOwn(next);
    onValueChange?.(next);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    // Only the buttons of this accordion, not those of one inside its content.
    const ids = items.map((item) => `${item.id}-trigger`);
    const index = ids.indexOf(event.currentTarget.id);
    const moves: Record<string, number | undefined> = {
      ArrowDown: (index + 1) % ids.length,
      ArrowUp: (index - 1 + ids.length) % ids.length,
      Home: 0,
      End: ids.length - 1,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const buttons = rootRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? [];
    [...buttons].find((button) => button.id === ids[next])?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={cn('grid w-full [&>[data-disclosure]+[data-disclosure]]:border-t-0', className)}
      {...props}
    >
      {items.map(({ content, id, meta, summary, ...state }) => (
        <Disclosure
          key={id}
          {...state}
          headingLevel={headingLevel}
          id={id}
          indicator={indicator}
          meta={meta}
          onOpenChange={(open) => change(id, open)}
          onTriggerKeyDown={onKeyDown}
          open={openIds.includes(id)}
          summary={summary}
        >
          {content}
        </Disclosure>
      ))}
    </div>
  );
}
