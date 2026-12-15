import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '@/lib/cn';

export function Kbd({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement>; children: ReactNode }) {
  return (
    <kbd className={cn('w-kbd', className)} {...props}>
      {children}
    </kbd>
  );
}
