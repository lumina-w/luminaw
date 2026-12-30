import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface KbdProps extends ComponentProps<'kbd'> {
  /** The name of the key as printed on it (Ctrl, K, Esc). */
  children: ReactNode;
}

export function Kbd({ children, className, ...props }: KbdProps) {
  return (
    <kbd
      className={cn(
        'inline-block rounded-(--w-radius-compact) border border-border-strong bg-subtle px-1.5 py-0.5 font-mono text-(length:--w-font-caption-sm-size) leading-[1.4] text-fg',
        className,
      )}
      {...props}
    >
      {children}
    </kbd>
  );
}
