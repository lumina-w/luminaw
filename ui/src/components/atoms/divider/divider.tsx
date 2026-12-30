import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerVariant = 'default' | 'strong';

export interface DividerProps extends Omit<ComponentProps<'hr'>, 'children'> {
  /** `horizontal` separates stacked blocks; `vertical` separates items of a row. */
  orientation?: DividerOrientation;
  /** `default` separates rows; `strong` opens a section with an ink rule. */
  variant?: DividerVariant;
}

const orientationClasses: Record<DividerOrientation, string> = {
  horizontal: 'h-0 w-full border-t',
  vertical: 'h-auto w-0 self-stretch border-s',
};

const variantClasses: Record<DividerVariant, string> = {
  default: 'border-border',
  strong: 'border-border-emphasis',
};

/** A decorative rule: headings and landmarks give the structure, so it is not announced. */
export function Divider({
  className,
  orientation = 'horizontal',
  variant = 'default',
  ...props
}: DividerProps) {
  return (
    <hr
      {...props}
      aria-hidden="true"
      data-orientation={orientation}
      className={cn(
        'm-0 border-0',
        orientationClasses[orientation],
        variantClasses[variant],
        className,
      )}
    />
  );
}
