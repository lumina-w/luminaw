import type { ComponentProps } from 'react';
import { HEIGHT, toneClasses } from '@/lib/chart';
import type { ChartTone } from '@/lib/chart';
import { cn } from '@/lib/cn';

export interface SparklineProps extends Omit<ComponentProps<'svg'>, 'children' | 'values'> {
  /** The trend in words, for screen readers ("Income, last 6 months, rising"). */
  label: string;
  /** The colour of the line, one of the five of the charts. */
  tone?: ChartTone;
  /** The values, oldest first. */
  values: readonly number[];
}

/** A small trend line beside a figure. */
export function Sparkline({ className, label, tone = 1, values, ...props }: SparklineProps) {
  const low = Math.min(...values);
  const range = Math.max(...values) - low || 1;
  const points = values
    .map((value, i) => {
      const left = values.length === 1 ? 50 : (i / (values.length - 1)) * 100;
      return `${left},${HEIGHT - ((value - low) / range) * HEIGHT}`;
    })
    .join(' ');
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 100 ${HEIGHT}`}
      preserveAspectRatio="none"
      className={cn(
        'inline-block h-(--w-size-sparkline-height) w-(--w-size-sparkline-width) shrink-0 overflow-visible align-middle',
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      <polyline
        className="fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
        points={points}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
