import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export interface ProgressBarProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The accessible name (Reading progress), passed by the product in its language. */
  label: string;
  /** The value that means complete. */
  max?: number;
  /** The progress, from 0 to `max`; a value outside the range is clamped. */
  value: number;
  /** The value in words, for a unit other than a percentage (3 of 8 steps). */
  valueText?: string;
}

export function ProgressBar({
  className,
  label,
  max = 100,
  value,
  valueText,
  ...props
}: ProgressBarProps) {
  const clamped = Number.isNaN(value) ? 0 : Math.min(max, Math.max(0, value));
  return (
    <div
      {...props}
      aria-label={label}
      aria-valuemax={max}
      aria-valuemin={0}
      aria-valuenow={Math.round(clamped)}
      aria-valuetext={valueText}
      role="progressbar"
      className={cn(
        'h-(--w-size-progress) w-full overflow-hidden bg-border forced-colors:border',
        className,
      )}
    >
      <span
        className="block h-full bg-accent transition-[width] duration-(--w-duration-moderate) ease-standard motion-reduce:transition-none forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none"
        style={{ width: `${max > 0 ? (clamped / max) * 100 : 0}%` }}
      />
    </div>
  );
}
