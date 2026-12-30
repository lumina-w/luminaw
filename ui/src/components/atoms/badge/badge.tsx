import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type BadgeVariant = 'solid' | 'outline' | 'subtle';

export interface BadgeProps extends ComponentProps<'span'> {
  /** The property of the item, one or two words. */
  children: ReactNode;
  /** `solid` is filled with the action colour, `outline` has a blue border, `subtle` a tint. */
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  outline: 'border-link text-link',
  solid: 'border-transparent bg-action text-on-action',
  subtle: 'border-transparent bg-accent-subtle text-link',
};

export function Badge({ children, className, variant = 'solid', ...props }: BadgeProps) {
  return (
    <span
      {...props}
      data-badge={variant}
      className={cn(
        'inline-flex items-center gap-2 rounded-control border px-2.5 py-1 font-display text-label-sm whitespace-nowrap uppercase',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
