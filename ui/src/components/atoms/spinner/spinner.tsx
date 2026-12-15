import type { HTMLAttributes, Ref } from 'react';
import { cn } from '@/lib/cn';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  ref?: Ref<HTMLSpanElement>;
  size?: SpinnerSize;
  /** Announced as a status. Omit when the parent already reports it (aria-busy on a button). */
  label?: string;
}

export function Spinner({ size = 'md', label, className, ...props }: SpinnerProps) {
  const classes = cn('w-spinner', `w-spinner--${size}`);
  if (!label) return <span {...props} aria-hidden="true" className={cn(classes, className)} />;
  // The status wrapper is the root, so it takes the native attributes and the ref.
  return (
    <span {...props} className={cn('w-spinner-status', className)} role="status">
      <span aria-hidden="true" className={classes} />
      <span className="w-sr-only">{label}</span>
    </span>
  );
}
