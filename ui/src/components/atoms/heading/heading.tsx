import type { ComponentProps } from 'react';
import type { TextStyle, TextTone } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

const headingStyle: Record<HeadingLevel, TextStyle> = {
  1: 'display-sm',
  2: 'heading-xl',
  3: 'heading-md',
  4: 'heading-sm',
  5: 'heading-xs',
  6: 'heading-xs',
};

export interface HeadingProps extends ComponentProps<'h1'> {
  /** The level in the outline of the page, from 1 to 6; it also picks the default style. */
  level: HeadingLevel;
  /** The colour role, one of the tones of Text. */
  tone?: TextTone;
  /** The text style, when the look must differ from the one of the level. */
  variant?: TextStyle;
}

export function Heading({ level, variant, tone = 'primary', className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cn(`w-text--${variant ?? headingStyle[level]}`, `w-tone--${tone}`, className)}
      {...props}
    />
  );
}
