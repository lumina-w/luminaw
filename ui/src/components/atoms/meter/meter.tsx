'use client';

import { useId, type HTMLAttributes, type Ref } from 'react';
import { Text } from '@/components/atoms/text';
import { cn } from '@/lib/cn';

/** Where the value falls: `under`, `inside` or `over` the target window. */
export type MeterZone = 'under' | 'inside' | 'over';

export interface MeterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Extra classes for layout, such as a margin; never to set the size or the colour. */
  className?: string;
  /** End of the target window; a value above it is `over`. */
  high: number;
  /** What is measured, shown above the track and used as its accessible name. */
  label: string;
  /** Start of the target window; a value below it is `under`. */
  low: number;
  /** End of the scale. Leave room after `high`, so a value over the window still moves the fill. */
  max: number;
  /** Start of the scale. */
  min?: number;
  /** The root `div`. */
  ref?: Ref<HTMLDivElement>;
  /** The measured amount. Outside the scale the fill stops at its end; `valueText` still says it. */
  value: number;
  /**
   * The value in words, shown beside the label and read by screen readers. It names the zone, so
   * the colour is never the only cue ("18 sent, 2 under the target").
   */
  valueText: string;
}

const tones = { under: 'warning', inside: 'success', over: 'danger' } as const;
const fills: Record<MeterZone, string> = {
  under: 'bg-warning',
  inside: 'bg-success',
  over: 'bg-danger',
};

export function Meter({
  className,
  high,
  label,
  low,
  max,
  min = 0,
  value,
  valueText,
  ...props
}: MeterProps) {
  const labelId = useId();
  const zone: MeterZone = value < low ? 'under' : value > high ? 'over' : 'inside';
  const clamp = (amount: number) => Math.min(max, Math.max(min, amount));
  const percent = (amount: number) => (max > min ? ((clamp(amount) - min) / (max - min)) * 100 : 0);

  return (
    <div {...props} className={cn('grid w-full min-w-0 gap-(--w-gap-xs)', className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-(--w-gap-md) gap-y-(--w-gap-3xs)">
        <Text asChild variant="caption">
          <span id={labelId}>{label}</span>
        </Text>
        <Text asChild variant="caption" tone={tones[zone]}>
          <span aria-hidden="true" className="tabular-nums">
            {valueText}
          </span>
        </Text>
      </div>
      <div
        aria-labelledby={labelId}
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={clamp(value)}
        aria-valuetext={valueText}
        className="relative h-(--w-size-meter) rounded-(--w-radius-mark) bg-subtle outline-1 -outline-offset-1 outline-border-strong"
        data-zone={zone}
        role="meter"
      >
        <span
          className={cn(
            'absolute inset-y-0 left-0 rounded-(--w-radius-mark) forced-colors:bg-[Highlight]',
            'transition-[width] duration-(--w-duration-moderate) ease-(--w-easing-standard) motion-reduce:transition-none',
            fills[zone],
          )}
          style={{ width: `${percent(value)}%` }}
        />
        {[low, high].map((edge, index) => (
          <span
            key={index}
            className="absolute -inset-y-(--w-gap-3xs) w-(--w-border-width-thick) -translate-x-1/2 bg-fg forced-colors:bg-[CanvasText]"
            data-window-edge=""
            style={{ left: `${percent(edge)}%` }}
          />
        ))}
      </div>
    </div>
  );
}
