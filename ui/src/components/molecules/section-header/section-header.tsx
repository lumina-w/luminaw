import type { ComponentProps, ReactNode } from 'react';
import { Eyebrow } from '@/components/atoms/eyebrow/eyebrow';
import { Heading, type HeadingLevel } from '@/components/atoms/heading/heading';
import { IndexNumber } from '@/components/atoms/index-number/index-number';
import type { TextStyle } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface SectionHeaderProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** Anything under the introduction, such as a Button. */
  children?: ReactNode;
  /** The number of the section on the page, from 1. */
  index?: number;
  /** One or two sentences under the title. */
  intro?: ReactNode;
  /** The kind of section, in an Eyebrow over the title. */
  label?: ReactNode;
  /** The level of the heading, from the outline of the page. */
  level?: HeadingLevel;
  /** The title of the section. */
  title: ReactNode;
  /** A type style for the title other than the one of its level. */
  variant?: TextStyle;
}

/** The title of a section, with an optional number, label and introduction. */
export function SectionHeader({
  children,
  className,
  index,
  intro,
  label,
  level = 2,
  title,
  variant,
  ...props
}: SectionHeaderProps) {
  return (
    <div className={cn('grid gap-4', className)} {...props}>
      {(label || index !== undefined) && (
        <div className="flex items-baseline gap-3">
          {index !== undefined && <IndexNumber value={index} />}
          {label && <Eyebrow>{label}</Eyebrow>}
        </div>
      )}
      <Heading level={level} variant={variant}>
        {title}
      </Heading>
      {intro && <div className="text-fg-muted">{intro}</div>}
      {children}
    </div>
  );
}
