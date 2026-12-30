import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export type IndexNumberTone = 'accent' | 'muted';

export interface IndexNumberProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** `accent` for the current or done items; `muted` for the ones ahead. */
  tone?: IndexNumberTone;
  /** The position in the list, shown with two digits (01). */
  value: number;
}

const toneClasses: Record<IndexNumberTone, string> = {
  accent: 'text-accent-text',
  muted: 'text-fg-muted',
};

export function IndexNumber({ className, tone = 'accent', value, ...props }: IndexNumberProps) {
  return (
    <span
      data-tone={tone}
      className={cn('font-display text-index tabular-nums', toneClasses[tone], className)}
      {...props}
    >
      {String(value).padStart(2, '0')}
    </span>
  );
}
