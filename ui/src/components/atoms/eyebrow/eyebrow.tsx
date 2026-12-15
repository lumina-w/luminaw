import { Slot } from '@radix-ui/react-slot';
import type { ElementType, HTMLAttributes, Ref } from 'react';
import { cn } from '@/lib/cn';

export type EyebrowTone = 'link' | 'muted';

export interface EyebrowProps extends HTMLAttributes<HTMLElement> {
  /** Render the only child instead of a `span`, with the eyebrow style on it. */
  asChild?: boolean;
  ref?: Ref<HTMLElement>;
  /** `link` is a blue label for site headers; `muted` a grey one for pages and blog posts. */
  tone?: EyebrowTone;
  /** Short rule before the text. */
  rule?: boolean;
}

export function Eyebrow({
  asChild = false,
  tone = 'link',
  rule = false,
  className,
  ...props
}: EyebrowProps) {
  const Root = (asChild ? Slot : 'span') as ElementType;
  return (
    <Root
      className={cn('w-eyebrow', `w-eyebrow--${tone}`, rule && 'w-eyebrow--rule', className)}
      {...props}
    />
  );
}
