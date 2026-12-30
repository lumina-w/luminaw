import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '@/lib/cn';
import type { StatusTone } from '@/components/atoms/status-badge/status-badge';

export type StatusDotSize = 'md' | 'lg';

export interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  ref?: Ref<HTMLSpanElement>;
  tone?: StatusTone;
  size?: StatusDotSize;
  /** State shown next to the dot ("Available"). Without it the dot is decorative. */
  children?: ReactNode;
}

export function StatusDot({
  tone = 'success',
  size = 'md',
  children,
  className,
  ...props
}: StatusDotProps) {
  const dot = (
    <span
      aria-hidden="true"
      className={cn('w-status-dot', `w-status-dot--${tone}`, `w-status-dot--${size}`)}
    />
  );
  return (
    <span className={cn('w-status', className)} {...props}>
      {dot}
      {children}
    </span>
  );
}
