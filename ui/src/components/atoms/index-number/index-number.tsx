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
