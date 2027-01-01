'use client';

import { Pause, Play } from 'lucide-react';
import { type ComponentProps, useState } from 'react';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { cn } from '@/lib/cn';

export interface MarqueeProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The words that cross the page, in order. */
  items: readonly string[];
  /** The name of the group for screen readers, such as "What we do". */
  label: string;
  /** The name of the button that stops the words. */
  pauseLabel?: string;
  /** The name of the button once the words are stopped. */
  playLabel?: string;
}

/**
 * Words that cross the page without end, with a button that stops them; they stand still under
 * reduced motion, without the button.
 */
export function Marquee({
  className,
  items,
  label,
  pauseLabel = 'Pause the moving text',
  playLabel = 'Play the moving text',
  ...props
}: MarqueeProps) {
  const [paused, setPaused] = useState(false);
  const words = items.map((item, index) => (
    <li className="px-4" key={`${index}-${item}`}>
      {item}
    </li>
  ));
  const list = 'm-0 flex w-1/2 shrink-0 list-none p-0 motion-reduce:w-full motion-reduce:flex-wrap';
  return (
    <div
      aria-label={label}
      role="group"
      className={cn('flex min-w-0 items-center gap-(--w-gap-md)', className)}
      {...props}
    >
      <div className="min-w-0 flex-1 overflow-hidden">
        <div
          className={cn(
            'w-marquee flex w-max min-w-[200%] text-link motion-reduce:w-full motion-reduce:min-w-0',
            paused && '[animation-play-state:paused]',
          )}
        >
          <ul className={list}>{words}</ul>
          <ul aria-hidden="true" className={cn(list, 'motion-reduce:hidden')}>
            {words}
          </ul>
        </div>
      </div>
      <IconButton
        aria-label={paused ? playLabel : pauseLabel}
        className="shrink-0 motion-reduce:hidden"
        icon={paused ? Play : Pause}
        onClick={() => setPaused(!paused)}
      />
    </div>
  );
}
