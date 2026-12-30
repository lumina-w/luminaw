import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface CodeProps extends ComponentProps<'code'> {
  /** The command, file name or value, exactly as it is typed. */
  children: ReactNode;
}

export function Code({ children, className, ...props }: CodeProps) {
  return (
    <code
      className={cn(
        'rounded-(--w-radius-compact) border border-border bg-subtle [box-decoration-break:clone] px-[0.4em] py-[0.1em] font-mono text-[length:0.875em] wrap-anywhere text-fg',
        className,
      )}
      {...props}
    >
      {children}
    </code>
  );
}
