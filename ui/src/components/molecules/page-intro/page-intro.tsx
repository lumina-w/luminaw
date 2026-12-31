import type { ComponentProps, ReactNode } from 'react';
import { Eyebrow } from '@/components/atoms/eyebrow/eyebrow';
import { Heading } from '@/components/atoms/heading/heading';
import type { TextStyle } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface PageIntroProps extends Omit<ComponentProps<'header'>, 'title'> {
  /** The introduction: a paragraph or two. */
  children?: ReactNode;
  /** The kind of page, in an Eyebrow over the title. */
  eyebrow?: ReactNode;
  /** The title of the page, its only level 1 heading. */
  title: ReactNode;
  /** A type style for the title other than the one of level 1. */
  variant?: TextStyle;
}

/** The title of a page with its introduction. */
export function PageIntro({
  children,
  className,
  eyebrow,
  title,
  variant,
  ...props
}: PageIntroProps) {
  return (
    <header className={cn('grid gap-4', className)} {...props}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading level={1} variant={variant}>
        {title}
      </Heading>
      {children && <div className="text-fg-muted">{children}</div>}
    </header>
  );
}
