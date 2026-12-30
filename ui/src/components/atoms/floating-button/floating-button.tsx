import type { ComponentProps } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { cn } from '@/lib/cn';
import { type Glyph, glyphProps } from '@/lib/glyph';
import { externalRel } from '@/lib/link';

export type FloatingButtonVariant = 'primary' | 'secondary';

export interface FloatingButtonProps extends Omit<
  ComponentProps<'a'>,
  'aria-label' | 'children' | 'href' | 'target'
> {
  /** The accessible name: the button has no visible text. */
  'aria-label': string;
  /** The destination. */
  href: string;
  /**
   * The Lucide icon or brand mark, drawn by Icon at `lg`. A name of the earlier icon set also
   * works until every component uses Lucide.
   */
  icon: Glyph;
  /** Where the destination opens, chosen at each use: `_self` or `_blank`. */
  target: string;
  /** `primary` is filled for the main contact channel; `secondary` is outlined on a surface. */
  variant?: FloatingButtonVariant;
}

const variantClasses: Record<FloatingButtonVariant, string> = {
  primary: 'bg-action text-on-action hover:bg-action-hover forced-colors:border',
  secondary: 'border border-border-strong bg-surface text-fg hover:border-link hover:text-link',
};

/** The parent stack, FloatingActions, places it on the page. */
export function FloatingButton({
  className,
  icon,
  rel,
  target,
  variant = 'primary',
  ...props
}: FloatingButtonProps) {
  return (
    <a
      data-floating-button={variant}
      rel={externalRel(target, rel)}
      target={target}
      className={cn(
        'inline-flex size-(--w-size-fab) items-center justify-center rounded-control no-underline shadow-(--w-shadow-floating) transition-[background-color,border-color,color] duration-(--w-duration-base) ease-standard focus-visible:outline-offset-3 focus-visible:outline-border-emphasis',
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      <Icon {...glyphProps(icon)} size="lg" className="text-inherit" />
    </a>
  );
}
