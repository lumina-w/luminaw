import { Slot } from '@radix-ui/react-slot';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';
import { textStyleTokens } from '@/tokens/token-names';

/** Every text style of the token source (`font.style`), generated from it. */
export const textStyles = textStyleTokens;
export type TextStyle = (typeof textStyles)[number];

/**
 * Text colors, each passing 4.5:1 on canvas and surface in both themes, except `inverse`
 * (only on `bg-inverse`) and `on-action` (only on the action color).
 * - primary: default copy and headings.
 * - secondary: supporting copy, metadata, captions.
 * - link: blue for interactive text and highlighted words.
 * - accent: blue for emphasis that is not interactive (indexes, highlighted figures).
 * - success, warning, danger, info: state messages.
 */
export const textTones = [
  'primary',
  'secondary',
  'link',
  'accent',
  'success',
  'warning',
  'danger',
  'info',
  'inverse',
  'on-action',
] as const;
export type TextTone = (typeof textTones)[number];

/** The utility of each tone, shared with Icon so an icon and its words use one palette. */
export const toneClasses: Record<TextTone, string> = {
  primary: 'text-fg',
  secondary: 'text-fg-muted',
  link: 'text-link',
  accent: 'text-accent-text',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
  info: 'text-info',
  inverse: 'text-fg-inverse',
  'on-action': 'text-on-action',
};

export interface TextProps extends ComponentProps<'p'> {
  /** Renders the only child instead of a `p`, with the text style on it. */
  asChild?: boolean;
  /** The colour role: `primary` for copy, `secondary` for supporting copy, or a state. */
  tone?: TextTone;
  /** The text style: family, size, line height, weight, letter spacing and case. */
  variant?: TextStyle;
}

export function Text({
  asChild = false,
  variant = 'body-md',
  tone = 'primary',
  className,
  ...props
}: TextProps) {
  const Root = asChild ? Slot : 'p';
  return <Root className={cn(`w-text--${variant}`, `w-tone--${tone}`, className)} {...props} />;
}
