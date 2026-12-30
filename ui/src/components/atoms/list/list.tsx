import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ListMarker = 'dash' | 'diamond' | 'check' | 'dot';

export interface ListProps extends ComponentProps<'ul'> {
  /** The items, as `li` elements. */
  children: ReactNode;
  /** The mark before each item: `dash`, `diamond`, `dot`, or `check` for what is included. */
  marker?: ListMarker;
}

// The mark is a pseudo-element of each item, so the children stay plain `li` elements. The check
// is the Lucide Check glyph as a mask.
const markerClasses: Record<ListMarker, string> = {
  check:
    '*:before:top-[0.25em] *:before:size-(--w-size-icon-sm) *:before:bg-link *:before:[mask:url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22black%22%20stroke-width=%222%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%3E%3Cpath%20d=%22M20%206%209%2017l-5-5%22/%3E%3C/svg%3E)_center/contain_no-repeat]',
  dash: '*:before:top-[0.78em] *:before:h-(--w-border-width-thin) *:before:w-(--w-size-marker-md) *:before:bg-accent',
  diamond:
    '*:before:top-[0.6em] *:before:size-(--w-size-marker-sm) *:before:rotate-45 *:before:bg-accent',
  dot: '*:before:top-[0.6em] *:before:size-1.5 *:before:rounded-(--w-radius-round) *:before:bg-accent',
};

export function List({ children, className, marker = 'dash', ...props }: ListProps) {
  return (
    <ul
      data-list={marker}
      className={cn(
        "m-0 grid list-none gap-2.5 p-0 font-body text-body-sm leading-[1.55] text-fg *:relative *:ps-6 *:before:absolute *:before:start-0 *:before:content-[''] forced-colors:*:before:bg-[CanvasText] forced-colors:*:before:forced-color-adjust-none",
        markerClasses[marker],
        className,
      )}
      {...props}
    >
      {children}
    </ul>
  );
}
