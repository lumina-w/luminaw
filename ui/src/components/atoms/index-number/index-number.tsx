import type { HTMLAttributes, Ref } from 'react';
import { cn } from '@/lib/cn';

export type IndexTone = 'accent' | 'muted';

export interface IndexProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  ref?: Ref<HTMLSpanElement>;
  /** Position in a list; rendered with two digits (`01`). */
  value: number;
  tone?: IndexTone;
}

export function Index({ value, tone = 'accent', className, ...props }: IndexProps) {
  return (
    <span className={cn('w-index', `w-index--${tone}`, className)} {...props}>
      {String(value).padStart(2, '0')}
    </span>
  );
}

export interface NumeralProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  ref?: Ref<HTMLSpanElement>;
  /** Rendered with two digits (`01`). */
  value: number;
}

/**
 * Large, faint decorative number behind a section or card. Drawn by CSS from `data-value`, so
 * it is not text: screen readers and contrast checks skip it.
 */
export function Numeral({ value, className, ...props }: NumeralProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={cn('w-numeral', className)}
      data-value={String(value).padStart(2, '0')}
    />
  );
}
