import type { ComponentProps } from 'react';
import { VisuallyHidden } from '@/components/atoms/visually-hidden/visually-hidden';
import { cn } from '@/lib/cn';

interface LanguageToggleOwnProps {
  /** Extra classes for layout, such as a margin. */
  className?: string;
  /** The visible code of the other language (EN). */
  code: string;
  /** The BCP 47 tag of the other language (en). */
  lang: string;
  /** The name of that language in itself (English), read before the code. */
  language: string;
}

export type LanguageToggleProps = LanguageToggleOwnProps &
  (
    | (Omit<ComponentProps<'a'>, 'children' | 'className' | 'lang'> & {
        /** The same page in the other language; it renders a link. */
        href: string;
      })
    | (Omit<ComponentProps<'button'>, 'children' | 'className' | 'lang'> & { href?: undefined })
  );

const classes =
  'inline-flex h-touch min-w-touch cursor-pointer items-center justify-center rounded-control border border-border-strong bg-surface px-2.5 font-display text-nav font-(weight:--w-weight-mark) text-fg uppercase no-underline transition-[background-color,border-color] duration-(--w-duration-base) ease-standard hover:bg-subtle';

export function LanguageToggle(props: LanguageToggleProps) {
  const { className, code, lang, language, ...rest } = props;
  const content = (
    <>
      <VisuallyHidden lang={lang}>{language},</VisuallyHidden> <span lang={lang}>{code}</span>
    </>
  );
  if (rest.href !== undefined)
    return (
      <a className={cn(classes, className)} hrefLang={lang} {...rest}>
        {content}
      </a>
    );
  const { type = 'button', ...button } = rest;
  return (
    <button className={cn(classes, className)} type={type} {...button}>
      {content}
    </button>
  );
}
