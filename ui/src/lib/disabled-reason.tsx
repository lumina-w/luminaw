/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- The focusable wrapper of a disabled native control. */
import { Tooltip, type TooltipProps } from '@/components/atoms/tooltip/tooltip';
import { cn } from '@/lib/cn';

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

/**
 * Wraps a disabled control in a Tooltip that says why it is disabled; the control links `id`
 * itself. For the controls not yet moved to the component standard: a moved one, such as Button,
 * uses Tooltip directly.
 */
export function DisabledReason({ id, reason, block, persistent, children }: DisabledReasonProps) {
  if (!id || !reason) return children;
  return (
    <Tooltip
      className={block ? 'w-full' : undefined}
      content={reason}
      describeChild={false}
      id={id}
    >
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
