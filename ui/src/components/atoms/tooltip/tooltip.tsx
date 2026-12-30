'use client';

/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- The focusable wrapper of a disabled native control. */
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { Slot } from '@radix-ui/react-slot';
import { useId, type ReactElement, type ReactNode, type Ref } from 'react';
import { cn } from '@/lib/cn';

/** `right` suits a narrow rail (a collapsed sidebar), where a centered bubble would be cut off. */
export type TooltipPlacement = 'top' | 'bottom' | 'right';

export interface TooltipProps {
  /** Short text, one line. Never put links or actions inside. */
  content: ReactNode;
  /** One focusable element that takes a ref: an IconButton, a button, a link. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  /**
   * `description` (default) links the text with `aria-describedby`. `label` is for an
   * icon-only control whose name already says the same: the text is then left out of the
   * accessibility tree so the name is not read twice.
   */
  kind?: 'description' | 'label';
  placement?: TooltipPlacement;
  /**
   * Description id. Pass it when the described control is nested inside `children` (a
   * checkbox inside its label): that control then sets `aria-describedby` itself.
   */
  id?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Merged onto the bubble. */
  className?: string;
  /** The bubble, while it is shown. */
  ref?: Ref<HTMLDivElement>;
}

/** Gap between the trigger and the bubble, in pixels: the `offset-xs` token. */
const GAP = 8;
/** Space kept between the bubble and the viewport edge, in pixels. */
const EDGE = 8;
/** Pause before the bubble opens on hover, in milliseconds; focus opens it at once. */
const DELAY = 200;

/**
 * Bubble shown on hover and keyboard focus, on the Radix tooltip primitive: it stays while the
 * pointer is over it, closes with Escape (WCAG 1.4.13) and is placed in a portal, so no
 * scrolling container clips it and it flips to stay in the viewport.
 *
 * The description lives in a hidden element that is always in the document, so the trigger is
 * described whether the bubble is open or not, and a screen reader hears it once.
 */
export function Tooltip({
  content,
  children,
  kind = 'description',
  placement = 'top',
  id,
  open,
  defaultOpen,
  onOpenChange,
  className,
  ref,
}: TooltipProps) {
  const autoId = useId();
  const descriptionId = id ?? autoId;
  const describes = kind === 'description';

  return (
    <TooltipPrimitive.Provider delayDuration={DELAY}>
      <TooltipPrimitive.Root defaultOpen={defaultOpen} onOpenChange={onOpenChange} open={open}>
        <TooltipPrimitive.Trigger asChild>
          <TriggerChild description={describes && id === undefined ? descriptionId : undefined}>
            {children}
          </TriggerChild>
        </TooltipPrimitive.Trigger>
        {describes && (
          <span hidden id={descriptionId}>
            {content}
          </span>
        )}
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            aria-hidden
            className={cn('w-tooltip__bubble', className)}
            collisionPadding={EDGE}
            data-tooltip-content=""
            ref={ref}
            side={placement}
            sideOffset={GAP}
          >
            {content}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}

interface TriggerChildProps {
  /** The always-present description, added to the child's own `aria-describedby`. */
  description: string | undefined;
  children: ReactElement;
  'aria-describedby'?: string;
}

/**
 * Passes the trigger props Radix gives (handlers, ref, state) on to the child, except the
 * description Radix adds while open: the hidden description already says it, and a screen
 * reader would read it twice.
 */
function TriggerChild({ description, children, ...props }: TriggerChildProps) {
  delete props['aria-describedby'];
  return (
    <Slot {...props} aria-describedby={description} data-tooltip-trigger="">
      {children}
    </Slot>
  );
}

export interface DisabledReasonProps {
  /** Description id, set only while the control is disabled with a reason. */
  id: string | undefined;
  reason: string | undefined;
  /** Full-width wrapper for fields (inputs, selects, sliders). */
  block?: boolean;
  /** Keep the reason reachable when a native disabled control cannot receive focus. */
  persistent?: boolean;
  children: TooltipProps['children'];
}

/** Wraps a disabled control in a tooltip that says why it is disabled. */
export function DisabledReason({ id, reason, block, persistent, children }: DisabledReasonProps) {
  if (!id || !reason) return children;
  return (
    <Tooltip content={reason} id={id}>
      {persistent ? (
        // A disabled native control cannot receive focus; its wrapper takes it and the reason.
        <span
          aria-describedby={id}
          className={cn('w-disabled-trigger', block && 'w-disabled-trigger--block')}
          tabIndex={0}
        >
          {children}
        </span>
      ) : (
        children
      )}
    </Tooltip>
  );
}
