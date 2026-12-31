import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export interface MarqueeProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The words that cross the page, in order. */
  items: readonly string[];
  /** The name of the group for screen readers, such as "What we do". */
  label: string;
}

/** Words that cross the page without end; they stand still under reduced motion. */
export function Marquee({ className, items, label, ...props }: MarqueeProps) {
  const words = items.map((item, index) => (
    <li className="px-4" key={`${index}-${item}`}>
      {item}
    </li>
  ));
  const list = 'm-0 flex w-1/2 shrink-0 list-none p-0 motion-reduce:w-full motion-reduce:flex-wrap';
  return (
    <div aria-label={label} role="group" className={cn('overflow-hidden', className)} {...props}>
      <div className="w-marquee flex w-max min-w-[200%] text-link motion-reduce:w-full motion-reduce:min-w-0">
        <ul className={list}>{words}</ul>
        <ul aria-hidden="true" className={cn(list, 'motion-reduce:hidden')}>
          {words}
        </ul>
      </div>
    </div>
  );
}
