import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export type MarkerShape = 'diamond' | 'dot' | 'dash';
export type MarkerSize = 'sm' | 'md';
export type MarkerTone = 'accent' | 'muted' | 'success' | 'warning' | 'danger';

export interface MarkerProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** `diamond` separates facts, `dot` marks an item, `dash` leads a line. */
  shape?: MarkerShape;
  /** `sm` 5 px or `md` 8 px; a dash is one and a half times as wide. */
  size?: MarkerSize;
  /** The colour; it never carries the meaning alone. */
  tone?: MarkerTone;
}

const sizeClasses: Record<MarkerShape, Record<MarkerSize, string>> = {
  dash: {
    md: 'h-(--w-border-width-thin) w-[calc(var(--w-size-marker-md)*1.5)]',
    sm: 'h-(--w-border-width-thin) w-[calc(var(--w-size-marker-sm)*1.5)]',
  },
  diamond: {
    md: 'size-(--w-size-marker-md) rotate-45',
    sm: 'size-(--w-size-marker-sm) rotate-45',
  },
  dot: {
    md: 'size-(--w-size-marker-md) rounded-(--w-radius-round)',
    sm: 'size-(--w-size-marker-sm) rounded-(--w-radius-round)',
  },
};

const toneClasses: Record<MarkerTone, string> = {
  accent: 'bg-accent',
  danger: 'bg-danger',
  muted: 'bg-fg-muted',
  success: 'bg-success',
  warning: 'bg-warning',
};

export function Marker({
  className,
  shape = 'diamond',
  size = 'sm',
  tone = 'muted',
  ...props
}: MarkerProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      data-marker={shape}
      className={cn(
        'inline-block flex-none align-middle forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none',
        sizeClasses[shape][size],
        toneClasses[tone],
        className,
      )}
    />
  );
}
