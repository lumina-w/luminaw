'use client';

import { type ChangeEvent, type MouseEvent, useId, useState } from 'react';
import { Tooltip, type TooltipProps } from '@/components/atoms/tooltip/tooltip';
import { describedBy } from '@/lib/disabled';

/** The id and the description of a control that says why it takes no action. */
export function useInactive(reason: string | false | undefined, own?: string) {
  const id = useId();
  return { id, reason: reason || undefined, describedBy: describedBy(own, reason && id) };
}

export interface InactiveTooltipProps {
  children: TooltipProps['children'];
  /** Classes for the wrapper around the control, such as `w-full` for a field. */
  className?: string;
  /** The id of the description, linked by the control itself. */
  id: string;
  /**
   * True when the control may become inactive. Its tooltip then stays mounted and closed: wrapping
   * the control only when the reason appears would mount it again, and drop its focus and value.
   */
  keep: boolean;
  /** Why the control takes no action; nothing shows without it. */
  reason: string | undefined;
}

export function InactiveTooltip({ children, className, id, keep, reason }: InactiveTooltipProps) {
  const [open, setOpen] = useState(false);
  if (!keep) return children;
  return (
    <Tooltip
      className={className}
      content={reason ?? ''}
      describeChild={false}
      id={id}
      open={open && reason !== undefined}
      onOpenChange={setOpen}
    >
      {children}
    </Tooltip>
  );
}

interface CheckHandlers {
  checked?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onClick?: (event: MouseEvent<HTMLInputElement>) => void;
}

/**
 * The state and handlers of a native checkbox or radio that stays focusable while disabled and
 * ignores clicks. A controlled one is put back by React from `checked`; cancelling its click as
 * well would leave the browser's undo racing React's, so only an uncontrolled one cancels it.
 */
export function inactiveCheck(disabled: boolean, { checked, onChange, onClick }: CheckHandlers) {
  return {
    'aria-disabled': disabled || undefined,
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      if (!disabled) onChange?.(event);
    },
    onClick: (event: MouseEvent<HTMLInputElement>) => {
      if (!disabled) onClick?.(event);
      else if (checked === undefined) event.preventDefault();
    },
  };
}
