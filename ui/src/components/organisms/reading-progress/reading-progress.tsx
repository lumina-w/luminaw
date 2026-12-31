'use client';

import { type ComponentProps, useEffect, useState } from 'react';
import { ProgressBar } from '@/components/atoms/progress-bar/progress-bar';
import { cn } from '@/lib/cn';

export interface ReadingProgressProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Names the bar for screen readers, such as "Reading progress". */
  label: string;
  /** The id of the article; without it the bar measures the whole page. */
  targetId?: string;
  /** From 0 to 100 when the product measures it; without it the bar follows the scroll. */
  value?: number;
}

function measure(targetId: string | undefined) {
  const view = window.innerHeight;
  const target = targetId === undefined ? null : document.getElementById(targetId);
  if (!target) {
    const span = document.documentElement.scrollHeight - view;
    return span <= 0 ? 100 : (window.scrollY / span) * 100;
  }
  const { height, top } = target.getBoundingClientRect();
  const span = height - view;
  if (span > 0) return (-top / span) * 100;
  return top <= 0 ? 100 : 0;
}

/** A bar at the top of the window that fills as the person reads the article. */
export function ReadingProgress({
  className,
  label,
  targetId,
  value,
  ...props
}: ReadingProgressProps) {
  const [read, setRead] = useState(0);

  useEffect(() => {
    if (value !== undefined) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      setRead(measure(targetId));
    };
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [targetId, value]);

  return (
    <div
      className={cn('fixed inset-x-0 top-0 z-50 [&_[role=progressbar]]:rounded-none', className)}
      {...props}
    >
      <ProgressBar value={value ?? read} label={label} />
    </div>
  );
}
