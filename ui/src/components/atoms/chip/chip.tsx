import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ChipProps extends ComponentProps<'span'> {
  /** The tag, tool or technology, one or two words. */
  children: ReactNode;
  /** A visible counter, such as the posts of a tag; read after the text. */
  count?: number;
}

export function Chip({ children, className, count, ...props }: ChipProps) {
  return (
    <span
      {...props}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-control border border-border bg-transparent px-2.5 py-1.5 font-body text-chip text-fg',
        className,
      )}
    >
      {children}
      {count !== undefined && (
        <>
          {' '}
          <span className="font-mono text-(length:--w-font-label-sm-size) text-fg-muted">
            {count}
          </span>
        </>
      )}
    </span>
  );
}
