import type { ComponentProps, ReactNode } from 'react';
import type { StatusTone } from '@/components/atoms/status-badge/status-badge';
import { cn } from '@/lib/cn';

export type StatusDotSize = 'md' | 'lg';

export interface StatusDotProps extends ComponentProps<'span'> {
  /** The state in words (Available), next to the dot. Without it the dot is decorative. */
  children?: ReactNode;
  /** The diameter of the dot: `md` 7 px or `lg` 8 px. */
  size?: StatusDotSize;
  /** The state family: `success`, `info`, `warning`, `danger` or `neutral`. */
  tone?: StatusTone;
}

const toneClasses: Record<StatusTone, string> = {
  danger: 'bg-danger',
  info: 'bg-info',
  neutral: 'bg-fg-muted',
  success: 'bg-success',
  warning: 'bg-warning',
};

const sizeClasses: Record<StatusDotSize, string> = {
  lg: 'size-(--w-size-status-dot-lg)',
  md: 'size-(--w-size-status-dot)',
};

export function StatusDot({
  children,
  className,
  size = 'md',
  tone = 'success',
  ...props
}: StatusDotProps) {
  return (
    <span
      data-tone={tone}
      className={cn('inline-flex items-center gap-2 font-body text-status text-fg', className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          'flex-none rounded-(--w-radius-round) forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none',
          toneClasses[tone],
          sizeClasses[size],
        )}
      />
      {children}
    </span>
  );
}
