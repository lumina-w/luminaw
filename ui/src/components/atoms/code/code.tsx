import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '@/lib/cn';

export interface CodeProps extends HTMLAttributes<HTMLElement> {
  ref?: Ref<HTMLElement>;
  children: ReactNode;
}

/** Inline code inside prose: commands, file names, values. */
export function Code({ children, className, ...props }: CodeProps) {
  return (
    <code className={cn('w-code', className)} {...props}>
      {children}
    </code>
  );
}
