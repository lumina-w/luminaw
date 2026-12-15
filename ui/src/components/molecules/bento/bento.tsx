import { Slot } from '@radix-ui/react-slot';
import type { ElementType, HTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '@/lib/cn';

export interface BentoProps extends HTMLAttributes<HTMLElement> {
  /** Render the only child, such as a `ul`, instead of a `div`. */
  asChild?: boolean;
  ref?: Ref<HTMLElement>;
  children: ReactNode;
  cells?: boolean;
}
/** Responsive grid; with `asChild` on a list, callers provide the list items. */
export function Bento({
  asChild = false,
  cells = false,
  className,
  children,
  ...props
}: BentoProps) {
  const Root = (asChild ? Slot : 'div') as ElementType;
  return (
    <Root className={cn('w-bento', cells && 'w-bento--cells', className)} {...props}>
      {children}
    </Root>
  );
}
