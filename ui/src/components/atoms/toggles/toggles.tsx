'use client';

import { Moon, Sun } from 'lucide-react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ComponentProps, Ref } from 'react';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { cn } from '@/lib/cn';

type LanguageToggleBase = {
  /** Visible language code of the other version ("EN"). */
  code: string;
  /** Full name of that language in itself ("English"), read before the code. */
  language: string;
  /** BCP 47 tag of the other version ("en"). */
  lang: string;
  className?: string;
};

export type LanguageToggleProps = LanguageToggleBase &
  (
    | (Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className' | 'lang'> & {
        ref?: Ref<HTMLAnchorElement>;
        href: string;
      })
    | (Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'lang'> & {
        ref?: Ref<HTMLButtonElement>;
        href?: undefined;
      })
  );

/**
 * Switch to the other language version. Shows the code of the language it leads to, so the
 * accessible name ("English, EN") still contains the visible text.
 */
export function LanguageToggle(props: LanguageToggleProps) {
  const { code, language, lang, className, ...rest } = props;
  const content = (
    <>
      <span className="w-sr-only" lang={lang}>
        {language},
      </span>{' '}
      <span lang={lang}>{code}</span>
    </>
  );
  const classes = cn('w-language-toggle', className);
  if (rest.href !== undefined) {
    return (
      <a className={classes} hrefLang={lang} {...rest}>
        {content}
      </a>
    );
  }
  const { type = 'button', ...button } = rest;
  return (
    <button className={classes} type={type} {...button}>
      {content}
    </button>
  );
}

export type Theme = 'light' | 'dark';

export interface ThemeToggleProps extends Omit<
  ComponentProps<'button'>,
  'aria-label' | 'children' | 'disabled' | 'onChange'
> {
  /** The accessible name, a state (Dark theme): pressed means it is on. */
  label: string;
  /** Called with the theme to change to; the product stores and applies it. */
  onThemeChange: (theme: Theme) => void;
  /** The theme on display. */
  theme: Theme;
}

export function ThemeToggle({
  className,
  label,
  onThemeChange,
  theme,
  ...props
}: ThemeToggleProps) {
  const dark = theme === 'dark';
  return (
    <IconButton
      aria-label={label}
      // The page itself shows the state, so the button keeps its resting colours while pressed.
      className={cn('bg-surface text-fg', className)}
      icon={Moon}
      onClick={() => onThemeChange(dark ? 'light' : 'dark')}
      pressed={dark}
      pressedIcon={Sun}
      variant="secondary"
      {...props}
    />
  );
}
