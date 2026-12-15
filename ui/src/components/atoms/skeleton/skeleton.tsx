import type { HTMLAttributes, Ref } from 'react';
import { cn } from '@/lib/cn';

export type SkeletonShape = 'text' | 'block' | 'circle';

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  ref?: Ref<HTMLSpanElement>;
  shape?: SkeletonShape;
  /** Rows for `text`; the last one is shorter, like a paragraph. */
  lines?: number;
  /** CSS width (`12rem`, `60%`); `circle` uses it for both sides. */
  width?: string;
  /** CSS height for `block`. */
  height?: string;
}

/**
 * Placeholder with the shape of content still loading (cards, avatars, text). Hidden from
 * screen readers: the region that loads sets `aria-busy` and says what it is waiting for.
 */
export function Skeleton({
  shape = 'text',
  lines = 1,
  width,
  height,
  className,
  style,
  ...props
}: SkeletonProps) {
  const classes = cn('w-skeleton', `w-skeleton--${shape}`);
  if (shape === 'text') {
    return (
      <span
        {...props}
        aria-hidden="true"
        className={cn('w-skeleton-lines', className)}
        style={{ ...style, width }}
      >
        {Array.from({ length: lines }, (_, index) => (
          <span className={classes} key={index} />
        ))}
      </span>
    );
  }
  const size = shape === 'circle' ? { width, height: width } : { width, height };
  return (
    <span
      {...props}
      aria-hidden="true"
      className={cn(classes, className)}
      style={{ ...style, ...size }}
    />
  );
}
