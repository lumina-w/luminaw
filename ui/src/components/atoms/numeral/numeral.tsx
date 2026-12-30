import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export interface NumeralProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** The number, shown with two digits (01). */
  value: number;
}

/** Drawn by CSS from `data-value`, so it is not text: screen readers and contrast checks skip it. */
export function Numeral({ className, value, ...props }: NumeralProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      data-value={String(value).padStart(2, '0')}
      className={cn(
        'pointer-events-none font-display text-numeral text-fg opacity-[0.07] select-none before:content-[attr(data-value)]',
        className,
      )}
    />
  );
}
