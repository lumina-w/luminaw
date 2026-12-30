import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '@/lib/cn';

export interface ChipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'ref'> {
  ref?: Ref<HTMLSpanElement>;
  children: ReactNode;
  /** Visible counter (posts per tag); read after the text. */
  count?: number;
}

/** Static label for a tag, tool or technology. */
export function Chip({ children, count, className, ...spanProps }: ChipProps) {
  return (
    <span {...spanProps} className={cn('w-chip', className)}>
      {children}
      {count !== undefined && (
        <>
          {' '}
          <span className="w-chip__count">{count}</span>
        </>
      )}
    </span>
  );
}
