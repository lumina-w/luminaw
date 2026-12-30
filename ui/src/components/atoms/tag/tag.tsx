import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type TagVariant = 'outline' | 'ghost';

export interface TagProps extends ComponentProps<'a'> {
  /** The topic, one or two words. */
  children: ReactNode;
  /** The tag whose page is on display; sets `aria-current="page"` and the action fill. */
  current?: boolean;
  /** The page of the topic. */
  href: string;
  /** `outline` is the blue tag; `ghost` a quieter one for dense lists. */
  variant?: TagVariant;
}

const variantClasses: Record<TagVariant, string> = {
  ghost: 'border-border-strong text-fg-muted',
  outline: 'border-link text-link',
};

export function Tag({
  children,
  className,
  current = false,
  variant = 'outline',
  ...props
}: TagProps) {
  return (
    <a
      aria-current={current ? 'page' : undefined}
      data-tag={variant}
      className={cn(
        'inline-flex items-center rounded-control border px-2.5 py-1 font-display text-label-sm whitespace-nowrap uppercase no-underline transition-[background-color,border-color,color] duration-(--w-duration-base) ease-standard',
        "relative before:absolute before:inset-x-0 before:top-1/2 before:h-6 before:-translate-y-1/2 before:content-['']",
        variantClasses[variant],
        'hover:border-action hover:bg-action hover:text-on-action',
        current &&
          'border-action bg-action text-on-action hover:border-action-hover hover:bg-action-hover forced-colors:border-[Highlight] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
