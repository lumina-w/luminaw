'use client';

import * as RadixTooltip from '@radix-ui/react-tooltip';
import {
  cloneElement,
  type ComponentProps,
  type ReactElement,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { VisuallyHidden } from '@/components/atoms/visually-hidden/visually-hidden';
import { cn } from '@/lib/cn';
import { createFloatingLayer } from '@/lib/floating-layer';
import { timing } from '@/tokens/timing';

/** The theme of the closest `data-theme` scope around a node. */
const scopeTheme = (node: Element | null) =>
  node?.closest('[data-theme]')?.getAttribute('data-theme') ?? undefined;

/**
 * One layer for every bubble of a document, or of the modal dialog the trigger sits in: a bubble
 * left in the body would stay under the dialog, which the browser paints in its top layer.
 */
function tooltipLayer(trigger: Element): HTMLElement {
  const host = trigger.closest<HTMLElement>('dialog') ?? trigger.ownerDocument.body;
  const existing = host.querySelector<HTMLElement>(':scope > [data-tooltip-layer]');
  if (existing) return existing;
  const layer = createFloatingLayer(host, 'var(--w-z-index-overlay)');
  layer.setAttribute('data-tooltip-layer', '');
  return layer;
}

/**
 * The box around the trigger, without the description Radix gives it: that one points to the bubble,
 * which is hidden from assistive technology. The control inside carries the real one, and a list of
 * tabs allows no described element between itself and its tabs.
 */
function TriggerBox(props: ComponentProps<'span'>) {
  return <span {...props} aria-describedby={undefined} />;
}

export type TooltipSide = 'top' | 'right' | 'bottom' | 'left';

export interface TooltipProps {
  /**
   * Flips the bubble to the other side when the viewport has no room. Turn it off to keep the side
   * fixed, as in a documentation example that shows one side.
   */
  avoidCollisions?: boolean;
  /**
   * The trigger: one focusable element, such as a disabled Button or an info icon. It is wrapped
   * in an inline `span` that receives the hover and focus events.
   */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  /** Classes for the wrapper, such as `w-full` around a full-width trigger. */
  className?: string;
  /**
   * The text, passed by the product in its language. Keep it to one short sentence. It is shown in
   * the bubble and kept in the page in a VisuallyHidden span as the trigger's description.
   */
  content: string;
  /**
   * Opens the tooltip on the first render while it stays uncontrolled; hover, focus and Escape
   * still change it.
   */
  defaultOpen?: boolean;
  /**
   * Links the description to `children` with `aria-describedby`. Turn it off when the
   * focusable element sits deeper inside `children` and links `id` itself.
   */
  describeChild?: boolean;
  /**
   * The id of the hidden description, for a focusable element that links it itself; a generated id
   * otherwise.
   */
  id?: string;
  /** Called when the tooltip opens or closes, for a controlled `open`. */
  onOpenChange?: (open: boolean) => void;
  /** Keeps the tooltip open or closed, whatever the pointer and the focus do. */
  open?: boolean;
  /**
   * Where the bubble sits, 4 px from the trigger and centred on it; it flips to the opposite side
   * when there is no room.
   */
  side?: TooltipSide;
}

/**
 * A short text that describes its trigger, built on the Radix tooltip primitive. It opens on
 * hover and on focus, stays open while the pointer is over it, and closes with Escape (WCAG
 * 1.4.13). The bubble renders in a portal, in a layer at the end of the body that scrolls with the
 * page, so no overflow, table cell, card or preview frame clips it and it never trails its trigger,
 * and it takes the theme of the trigger's closest `data-theme` scope. The description is always in
 * the page, so a screen reader hears it on focus without waiting for the bubble.
 */
export function Tooltip({
  avoidCollisions = true,
  children,
  className,
  content,
  defaultOpen = false,
  describeChild = true,
  id,
  onOpenChange,
  open,
  side = 'top',
}: TooltipProps) {
  const generatedId = useId();
  const descriptionId = id ?? generatedId;
  const describedBy = [children.props['aria-describedby'], descriptionId].filter(Boolean).join(' ');
  const trigger = useRef<HTMLSpanElement>(null);
  // The portal leaves the trigger's theme scope, so the bubble carries that scope's theme itself.
  // It is read again on every opening, so a theme switched after mount reaches the bubble.
  const [theme, setTheme] = useState<string>();
  const [layer, setLayer] = useState<HTMLElement>();
  useLayoutEffect(() => {
    setTheme(scopeTheme(trigger.current));
    if (trigger.current) setLayer(tooltipLayer(trigger.current));
  }, []);
  useLayoutEffect(() => {
    if (open) setTheme(scopeTheme(trigger.current));
  }, [open]);
  const changeOpen = (next: boolean) => {
    if (next) setTheme(scopeTheme(trigger.current));
    onOpenChange?.(next);
  };

  return (
    <RadixTooltip.Provider delayDuration={timing.tooltipDelay}>
      <RadixTooltip.Root defaultOpen={defaultOpen} open={open} onOpenChange={changeOpen}>
        <RadixTooltip.Trigger asChild>
          <TriggerBox
            ref={trigger}
            data-tooltip-trigger=""
            className={cn('relative inline-flex', className)}
          >
            {describeChild ? cloneElement(children, { 'aria-describedby': describedBy }) : children}
            <VisuallyHidden id={descriptionId}>{content}</VisuallyHidden>
          </TriggerBox>
        </RadixTooltip.Trigger>
        <RadixTooltip.Portal container={layer}>
          <RadixTooltip.Content
            data-tooltip-content=""
            data-theme={theme}
            side={side}
            sideOffset={4}
            avoidCollisions={avoidCollisions}
            collisionPadding={8}
            // The description above is the accessible one; this copy only shows it.
            aria-hidden
            className="w-tooltip-motion z-(--w-z-index-overlay) w-max max-w-60 rounded-control bg-inverse px-2 py-1 font-body text-caption-sm text-fg-inverse shadow-overlay forced-colors:border forced-colors:border-[CanvasText]"
          >
            {content}
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
