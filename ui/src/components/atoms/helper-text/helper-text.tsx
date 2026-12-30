import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface HelperTextProps extends ComponentProps<'p'> {
  /** One short sentence of guidance. */
  children: ReactNode;
  /** Linked by the `aria-describedby` of the control. */
  id: string;
}

export function HelperText({ children, className, ...props }: HelperTextProps) {
  return (
    <p className={cn('m-0 font-body text-caption-sm text-fg-muted', className)} {...props}>
      {children}
    </p>
  );
}
