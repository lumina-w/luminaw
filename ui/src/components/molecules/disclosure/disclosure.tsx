'use client';

import { ChevronDown, Plus } from 'lucide-react';
import { type ComponentProps, type KeyboardEvent, type ReactNode, useId, useState } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';
import { InactiveTooltip, useInactive } from '@/lib/inactive';

export type DisclosureIndicator = 'caret' | 'plus';
export type DisclosureHeadingLevel = 2 | 3 | 4 | 5 | 6;

export type DisclosureProps = Omit<ComponentProps<'div'>, 'children' | 'id'> &
  DisabledState & {
    /** What the button shows and hides. */
    children: ReactNode;
    /** Shows the content from the start when the component keeps its own state. */
    defaultOpen?: boolean;
    /** Wraps the button in a heading of this level, so it shows in the outline of the page. */
    headingLevel?: DisclosureHeadingLevel;
    /** The start of the ids of the button and the content; generated when left out. */
    id?: string;
    /** The icon at the end: a chevron that turns, or a plus for questions. */
    indicator?: DisclosureIndicator;
    /** A short fact after the text, such as "3 files". */
    meta?: ReactNode;
    /** Called with the new state when the person opens or closes it. */
    onOpenChange?: (open: boolean) => void;
    /** Called when a key is pressed on the button. */
    onTriggerKeyDown?: (event: KeyboardEvent<HTMLButtonElement>) => void;
    /** Whether the content shows, when the product owns the state. */
    open?: boolean;
    /** The visible text of the button. */
    summary: ReactNode;
  };

/**
 * A button that shows and hides one part of the page. The hidden content stays mounted, so what it
 * holds keeps its state.
 */
export function Disclosure({
  children,
  className,
  defaultOpen = false,
  disabled = false,
  disabledReason,
  headingLevel,
  id,
  indicator = 'caret',
  meta,
  onOpenChange,
  onTriggerKeyDown,
  open,
  summary,
  ...props
}: DisclosureProps) {
  const generatedId = useId();
  const buttonId = `${id ?? generatedId}-trigger`;
  const panelId = `${id ?? generatedId}-panel`;
  const [own, setOwn] = useState(defaultOpen);
  const expanded = open ?? own;
  const state = useInactive(disabled && disabledReason);
  const button = (
    <InactiveTooltip
      className="w-full"
      id={state.id}
      keep={Boolean(disabledReason)}
      reason={state.reason}
    >
      <button
        type="button"
        id={buttonId}
        aria-controls={panelId}
        aria-describedby={state.describedBy}
        aria-disabled={disabled || undefined}
        aria-expanded={expanded}
        data-disclosure-trigger=""
        className="group/disclosure flex min-h-touch w-full cursor-pointer items-center gap-3 border-0 bg-transparent px-0 py-4 text-start font-display text-heading-sm text-fg transition-colors duration-(--w-duration-base) ease-standard not-aria-disabled:hover:text-link aria-disabled:cursor-not-allowed aria-disabled:opacity-(--w-opacity-disabled)"
        onClick={() => {
          if (disabled) return;
          setOwn(!expanded);
          onOpenChange?.(!expanded);
        }}
        onKeyDown={onTriggerKeyDown}
      >
        <span className="min-w-0 flex-1">{summary}</span>
        {meta && <span className="flex-none font-body text-caption text-fg-muted">{meta}</span>}
        <Icon
          icon={indicator === 'plus' ? Plus : ChevronDown}
          size="sm"
          tone="link"
          className={cn(
            'flex-none transition-[rotate] duration-(--w-duration-base) ease-standard',
            indicator === 'plus'
              ? 'group-aria-expanded/disclosure:rotate-45'
              : 'group-aria-expanded/disclosure:rotate-180',
          )}
        />
      </button>
    </InactiveTooltip>
  );
  const Heading = headingLevel ? (`h${headingLevel}` as const) : undefined;
  return (
    <div data-disclosure="" className={cn('w-full border-y border-border', className)} {...props}>
      {Heading ? <Heading className="m-0 [font:inherit]">{button}</Heading> : button}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!expanded}
        data-open={expanded || undefined}
        className="invisible grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,visibility] duration-(--w-duration-moderate) ease-standard data-open:visible data-open:grid-rows-[1fr] data-open:opacity-100"
      >
        <div className="min-h-0 overflow-hidden">
          <div data-disclosure-body="" className="pb-4 font-body text-body-md text-fg-muted">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
