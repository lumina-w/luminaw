import { Slot } from '@radix-ui/react-slot';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

export type EyebrowTone = 'link' | 'muted';

export interface EyebrowProps extends ComponentProps<'span'> {
  /** Renders the only child instead of a `span`, with the eyebrow style on it. */
  asChild?: boolean;
  /** Adds a short decorative rule before the text. */
  rule?: boolean;
  /** `link` is a blue label for site headers; `muted` a grey one for pages and blog posts. */
  tone?: EyebrowTone;
}

const toneClasses: Record<EyebrowTone, string> = {
  link: 'text-link',
  muted: 'text-fg-muted',
};

export function Eyebrow({
  asChild = false,
  className,
  rule = false,
  tone = 'link',
  ...props
}: EyebrowProps) {
  const Root = asChild ? Slot : 'span';
  return (
    <Root
      className={cn(
        'inline-flex items-center gap-2.5 font-display text-label-md uppercase',
        toneClasses[tone],
        rule &&
          "before:h-(--w-border-width-thin) before:w-(--w-size-rule) before:bg-accent before:content-['']",
        className,
      )}
      {...props}
    />
  );
}
