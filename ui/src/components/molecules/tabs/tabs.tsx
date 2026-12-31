'use client';

import {
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';
import { type Glyph, glyphProps } from '@/lib/glyph';
import { InactiveTooltip, useInactive } from '@/lib/inactive';

export type TabItem = DisabledState & {
  /** What shows while the tab is selected. */
  content: ReactNode;
  /** The icon before the text. */
  icon: Glyph;
  /** The text of the tab, one or two words. */
  label: string;
  /** The value of the tab, unique among them. */
  value: string;
};

export interface TabsProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'defaultValue' | 'onChange'
> {
  /** The tab selected first when the tabs keep their own; the first enabled one by default. */
  defaultValue?: string;
  /** The tabs, each with its panel. */
  items: TabItem[];
  /** The name of the list of tabs, such as "Account settings". */
  label: string;
  /** Called with the value of the tab the person selects. */
  onValueChange?: (value: string) => void;
  /** The selected tab when the product owns it; pair it with `onValueChange`. */
  value?: string;
}

interface TabProps extends Omit<ComponentProps<'button'>, 'disabled'> {
  item: TabItem;
}

function Tab({ item, ...props }: TabProps) {
  const disabled = item.disabled === true;
  const state = useInactive(disabled && item.disabledReason);
  return (
    <InactiveTooltip id={state.id} keep={Boolean(item.disabledReason)} reason={state.reason}>
      <button
        {...props}
        type="button"
        role="tab"
        aria-describedby={state.describedBy}
        aria-disabled={disabled || undefined}
        className="relative inline-flex min-h-touch flex-none cursor-pointer items-center gap-2 border-0 bg-transparent px-1 py-0 font-display text-nav text-link uppercase transition-colors duration-(--w-duration-base) ease-standard after:absolute after:inset-x-1 after:bottom-0 after:h-(--w-border-width-thick) after:scale-x-0 after:bg-accent after:transition-[scale] after:duration-(--w-duration-moderate) after:ease-standard hover:not-aria-disabled:text-link-hover focus-visible:-outline-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-(--w-opacity-disabled) aria-selected:after:scale-x-100"
      >
        <Icon {...glyphProps(item.icon)} size="sm" />
        {item.label}
      </button>
    </InactiveTooltip>
  );
}

/**
 * Panels of one view, one at a time: a named list of tabs and the panel of the selected one. Every
 * panel stays mounted, so a form split in tabs keeps its values, and the height follows the panel.
 */
export function Tabs({
  className,
  defaultValue,
  items,
  label,
  onValueChange,
  value,
  ...props
}: TabsProps) {
  const id = useId();
  const enabled = items.flatMap((item, index) => (item.disabled ? [] : [index]));
  const [own, setOwn] = useState(defaultValue);
  const requested = value ?? own;
  const found = items.findIndex((item) => item.value === requested && !item.disabled);
  const selected = found === -1 ? enabled[0] : found;
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [height, setHeight] = useState<number>();
  const [resizing, setResizing] = useState(false);

  useLayoutEffect(() => {
    const panel = document.getElementById(`${id}-panel-${selected}`);
    if (!panel || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      setHeight((previous) => {
        const next = panel.offsetHeight;
        if (previous !== undefined && previous !== next) setResizing(true);
        return next;
      });
    });
    observer.observe(panel);
    return () => observer.disconnect();
  }, [id, selected]);

  const select = (index: number) => {
    const next = items[index]!;
    if (next.disabled) return;
    setOwn(next.value);
    onValueChange?.(next.value);
    tabs.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const position = enabled.indexOf(index);
    const moves: Record<string, number | undefined> = {
      ArrowRight: enabled[(position + 1) % enabled.length],
      ArrowLeft: enabled[(position - 1 + enabled.length) % enabled.length],
      Home: enabled[0],
      End: enabled[enabled.length - 1],
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
  };

  return (
    <div data-tabs="" className={className} {...props}>
      <div
        aria-label={label}
        role="tablist"
        data-tabs-list=""
        className="flex gap-4 overflow-x-auto overflow-y-hidden shadow-[inset_0_calc(var(--w-border-width-thin)*-1)_0_var(--w-color-border-default)]"
      >
        {items.map((item, index) => (
          <Tab
            key={item.value}
            item={item}
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={index === selected}
            tabIndex={index === selected ? 0 : -1}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            onClick={() => select(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          />
        ))}
      </div>
      <div
        data-tabs-panels=""
        data-resizing={resizing || undefined}
        className="transition-[height] duration-(--w-duration-moderate) ease-standard data-resizing:overflow-hidden"
        style={height === undefined ? undefined : { height }}
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget) setResizing(false);
        }}
      >
        {items.map((item, index) => (
          <div
            key={item.value}
            id={`${id}-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${index}`}
            hidden={index !== selected}
            className={cn(
              'py-5 text-fg',
              index === selected &&
                'transition-[opacity,translate] duration-(--w-duration-moderate) ease-enter starting:translate-y-1 starting:opacity-0',
            )}
            // The tabs pattern makes the panel focusable, so Tab reaches one with only text.
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
          >
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
}
