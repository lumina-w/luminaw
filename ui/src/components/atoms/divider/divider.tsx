import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '@/lib/cn';

/** `default` separates rows; `strong` opens a section (an ink rule). */
export type DividerVariant = 'default' | 'strong';

export interface DividerProps extends HTMLAttributes<HTMLElement> {
  /** The `hr`, or the `div` when it carries text. */
  ref?: Ref<HTMLElement>;
  variant?: DividerVariant;
  /** Centered text between two rules (an "or" in a sign-in form). */
  children?: ReactNode;
}

export function Divider({ variant = 'default', children, className, ref, ...props }: DividerProps) {
  if (children === undefined) {
    return (
      <hr
        className={cn('w-divider', `w-divider--${variant}`, className)}
        ref={ref as Ref<HTMLHRElement>}
        {...props}
      />
    );
  }
  return (
    <div
      className={cn('w-divider', 'w-divider--label', `w-divider--${variant}`, className)}
      ref={ref as Ref<HTMLDivElement>}
      {...props}
    >
      <span className="w-divider__label">{children}</span>
    </div>
  );
}
