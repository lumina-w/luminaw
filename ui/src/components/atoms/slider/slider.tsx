'use client';

import { type ChangeEvent, type ComponentProps, type CSSProperties, useState } from 'react';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';
import { InactiveTooltip, useInactive } from '@/lib/inactive';

export type SliderProps = Omit<
  ComponentProps<'input'>,
  'type' | 'value' | 'defaultValue' | 'disabled' | 'min' | 'max'
> &
  DisabledState & {
    /** The value on the first render while the slider stays uncontrolled; `min` by default. */
    defaultValue?: number;
    /** The value in words when the number alone is unclear (3 pages), shown and read. */
    formatValue?: (value: number) => string;
    /** The highest value. */
    max?: number;
    /** The lowest value. */
    min?: number;
    /** Called with the new value as a number. */
    onValueChange?: (value: number) => void;
    /** The value, for a controlled slider. */
    value?: number;
    /** Shows the current value at the end of the track. */
    valued?: boolean;
  };

const trackClasses =
  '[&::-webkit-slider-runnable-track]:h-(--w-size-slider-track) [&::-webkit-slider-runnable-track]:rounded-(--w-radius-round) [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--w-color-action-primary)_var(--_fill,0%),var(--w-color-border-strong)_var(--_fill,0%))] [&::-moz-range-track]:h-(--w-size-slider-track) [&::-moz-range-track]:rounded-(--w-radius-round) [&::-moz-range-track]:bg-border-strong [&::-moz-range-progress]:h-(--w-size-slider-track) [&::-moz-range-progress]:rounded-(--w-radius-round) [&::-moz-range-progress]:bg-action';

const thumbClasses =
  '[&::-webkit-slider-thumb]:mt-[calc((var(--w-size-slider-track)-var(--w-size-slider-thumb))/2)] [&::-webkit-slider-thumb]:box-border [&::-webkit-slider-thumb]:size-(--w-size-slider-thumb) [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-(--w-radius-round) [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-action [&::-webkit-slider-thumb]:bg-surface [&::-webkit-slider-thumb]:transition-[scale] [&::-webkit-slider-thumb]:duration-(--w-duration-fast) [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-(--w-size-slider-thumb) [&::-moz-range-thumb]:rounded-(--w-radius-round) [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-action [&::-moz-range-thumb]:bg-surface [&::-moz-range-thumb]:transition-[scale] [&::-moz-range-thumb]:duration-(--w-duration-fast)';

export function Slider({
  className,
  defaultValue,
  disabled = false,
  disabledReason,
  formatValue,
  max = 100,
  min = 0,
  onChange,
  onValueChange,
  value,
  valued = false,
  ...props
}: SliderProps) {
  const state = useInactive(disabled && disabledReason, props['aria-describedby']);
  const [own, setOwn] = useState(defaultValue ?? min);
  const current = value ?? own;
  const fill = max > min ? ((current - min) / (max - min)) * 100 : 0;
  const text = formatValue?.(current);

  return (
    <InactiveTooltip
      className="w-full"
      id={state.id}
      keep={Boolean(disabledReason)}
      reason={state.reason}
    >
      <span
        className={cn(
          'inline-flex min-h-(--w-size-form-target) w-full items-center gap-3',
          disabled && 'opacity-(--w-opacity-disabled)',
          className,
        )}
      >
        <input
          type="range"
          aria-valuetext={text}
          {...props}
          max={max}
          min={min}
          value={current}
          aria-describedby={state.describedBy}
          aria-disabled={disabled || undefined}
          className={cn(
            'm-0 h-(--w-size-form-target) min-w-0 flex-1 appearance-none bg-transparent',
            trackClasses,
            thumbClasses,
            disabled
              ? 'cursor-not-allowed'
              : 'cursor-pointer hover:[&::-moz-range-thumb]:scale-110 hover:[&::-webkit-slider-thumb]:scale-110',
            'forced-colors:forced-color-adjust-none forced-colors:[--w-color-action-primary:Highlight] forced-colors:[--w-color-bg-surface:Canvas] forced-colors:[--w-color-border-strong:GrayText]',
          )}
          style={{ '--_fill': `${fill}%` } as CSSProperties}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            // The value stays controlled, so React puts the thumb back on a disabled slider.
            if (disabled) return;
            const next = Number(event.target.value);
            setOwn(next);
            onValueChange?.(next);
            onChange?.(event);
          }}
        />
        {valued && (
          <span aria-hidden="true" className="min-w-[4ch] text-end font-mono text-meta text-fg">
            {text ?? current}
          </span>
        )}
      </span>
    </InactiveTooltip>
  );
}
