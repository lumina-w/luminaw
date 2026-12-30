import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type StatusTone = 'success' | 'info' | 'warning' | 'danger' | 'neutral';

export interface StatusBadgeProps extends ComponentProps<'span'> {
  /** The state itself (Live, Coming soon, Published), never an action. */
  children: ReactNode;
  /** The state family: `success`, `info`, `warning`, `danger` or `neutral`. */
  tone?: StatusTone;
}

const toneClasses: Record<StatusTone, string> = {
  danger: 'border-danger bg-danger-subtle text-danger',
  info: 'border-info bg-(--w-color-status-info-subtle) text-info',
  neutral: 'border-border-strong bg-subtle text-fg-muted',
  success: 'border-success bg-(--w-color-status-success-subtle) text-success',
  warning: 'border-warning bg-(--w-color-status-warning-subtle) text-warning',
};

export function StatusBadge({ children, className, tone = 'success', ...props }: StatusBadgeProps) {
  return (
    <span
      {...props}
      data-tone={tone}
      className={cn(
        'inline-flex items-center gap-2 rounded-control border px-3 py-1.5 font-display text-label-sm whitespace-nowrap uppercase',
        toneClasses[tone],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="size-(--w-size-status-dot) flex-none rounded-(--w-radius-round) bg-current forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none"
      />
      {children}
    </span>
  );
}
