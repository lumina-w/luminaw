import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export type SkeletonShape = 'line' | 'block' | 'circle';

export interface SkeletonProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** The height of a `block`, in px or as a CSS length. */
  height?: number | string;
  /** The rows of a `line`; the last one is shorter, as in a paragraph. */
  lines?: number;
  /** `line` for text, `block` for a card or an image, `circle` for an avatar. */
  shape?: SkeletonShape;
  /** The width, in px or as a CSS length; `circle` uses it for both sides. */
  width?: number | string;
}

const pulse =
  'block bg-border animate-[w-pulse_var(--w-duration-pulse)_var(--w-easing-standard)_infinite] motion-reduce:animate-none forced-colors:border';

export function Skeleton({
  className,
  height,
  lines = 1,
  shape = 'line',
  style,
  width,
  ...props
}: SkeletonProps) {
  if (shape === 'line')
    return (
      <span
        {...props}
        aria-hidden="true"
        data-skeleton={shape}
        className={cn('grid gap-2', className)}
        style={{ ...style, width }}
      >
        {Array.from({ length: lines }, (_, index) => (
          <span
            key={index}
            className={cn(
              pulse,
              'h-(--w-size-skeleton-line) rounded-(--w-radius-mark)',
              lines > 1 && 'last:w-3/5',
            )}
          />
        ))}
      </span>
    );
  return (
    <span
      {...props}
      aria-hidden="true"
      data-skeleton={shape}
      className={cn(
        pulse,
        shape === 'circle'
          ? 'size-(--w-size-avatar-md) rounded-(--w-radius-round)'
          : 'h-32 w-full rounded-control',
        className,
      )}
      style={{ ...style, width, height: shape === 'circle' ? width : height }}
    />
  );
}
