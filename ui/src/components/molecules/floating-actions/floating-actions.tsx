import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface FloatingActionsProps extends ComponentProps<'div'> {
  /** One to three FloatingButton, the main one last. */
  children: ReactNode;
  /** The name of the group for screen readers, such as "Quick actions". */
  label: string;
}

/** A stack of floating buttons in the bottom corner, over the page. */
export function FloatingActions({ children, className, label, ...props }: FloatingActionsProps) {
  return (
    <div
      aria-label={label}
      role="group"
      className={cn(
        'fixed end-6 bottom-6 z-(--w-z-index-overlay) flex flex-col items-center gap-2',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
