import { Slot } from '@radix-ui/react-slot';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface BentoProps extends ComponentProps<'div'> {
  /** Renders the only child, such as a `ul`, instead of a `div`. */
  asChild?: boolean;
  /** Joins the cells with no gap between them, for cells that draw their own borders. */
  cells?: boolean;
  /** The cells, such as cards; with `asChild`, the list that holds them. */
  children: ReactNode;
}

/** A grid that fits as many columns of at least 240 px as its container holds. */
export function Bento({
  asChild = false,
  cells = false,
  children,
  className,
  ...props
}: BentoProps) {
  const Root = asChild ? Slot : 'div';
  return (
    <Root
      className={cn(
        'm-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] p-0',
        cells ? 'gap-0' : 'gap-4',
        className,
      )}
      {...props}
    >
      {children}
    </Root>
  );
}
