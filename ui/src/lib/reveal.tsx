import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface RevealProps {
  children: ReactNode;
  /** Classes while it is closed, such as a negative margin that takes back the gap around it. */
  closedClassName?: string;
  open: boolean;
}

/**
 * Opens and closes a block of a form by easing its height and opacity, so the form never
 * jumps. A closed block is inert: nobody can tab into it.
 */
export function Reveal({ children, closedClassName, open }: RevealProps) {
  return (
    <div
      aria-hidden={!open}
      inert={!open}
      className={cn(
        'grid transition-[grid-template-rows,margin,opacity] duration-(--w-duration-moderate) ease-standard motion-reduce:transition-none',
        open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        !open && closedClassName,
      )}
    >
      <div className={cn('min-h-0 min-w-0', open ? 'overflow-visible' : 'overflow-hidden')}>
        {children}
      </div>
    </div>
  );
}
