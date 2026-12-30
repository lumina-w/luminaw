import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '@/lib/cn';

/** `solid` is a filled label for site headers, `outline` a blog post tag, `subtle` a tinted label. */
export type BadgeVariant = 'solid' | 'outline' | 'subtle';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  ref?: Ref<HTMLSpanElement>;
  children: ReactNode;
  variant?: BadgeVariant;
}

export function Badge({ children, variant = 'solid', className, ...spanProps }: BadgeProps) {
  return (
    <span {...spanProps} className={cn('w-badge', `w-badge--${variant}`, className)}>
      {children}
    </span>
  );
}
