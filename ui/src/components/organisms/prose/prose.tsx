import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ProseSize = 'sm' | 'md';

export interface ProseProps extends ComponentProps<'div'> {
  /** The text as React elements; clean what people write before you turn it into elements. */
  children: ReactNode;
  /** The type and the space: `sm` for comments and previews. */
  size?: ProseSize;
}

const sizeClasses: Record<ProseSize, string> = {
  sm: 'text-body-md [&>*+*]:mt-(--w-gap-md)',
  md: 'text-body-lg [&>*+*]:mt-(--w-gap-xl)',
};

/** One entry per element of the text. */
const elementClasses = [
  '[&_h2]:mt-(--w-gap-5xl) [&_h2]:scroll-mt-(--w-layout-scroll-padding) [&_h2]:font-display [&_h2]:text-heading-lg',
  '[&_h3]:mt-(--w-gap-3xl) [&_h3]:scroll-mt-(--w-layout-scroll-padding) [&_h3]:font-display [&_h3]:text-heading-md',
  '[&_h4]:mt-(--w-gap-2xl) [&_h4]:font-display [&_h4]:text-heading-sm',
  '[&>:is(h2,h3,h4)+*]:mt-(--w-gap-md) [&>:first-child]:mt-0',
  '[&_a]:text-link [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-link-hover',
  '[&_strong]:font-(--w-font-label-md-weight)',
  '[&_:is(ul,ol)]:grid [&_:is(ul,ol)]:gap-(--w-gap-xs) [&_:is(ul,ol)]:ps-(--w-inset-2xl) [&_ol]:list-decimal [&_ul]:list-disc [&_li]:marker:text-fg-muted',
  '[&_blockquote]:mx-0 [&_blockquote]:border-s-(length:--w-border-width-bar) [&_blockquote]:border-accent [&_blockquote]:ps-(--w-inset-xl) [&_blockquote]:text-quote-sm [&_blockquote]:text-fg-muted [&_blockquote>*]:my-0',
  '[&_:not(pre)>code]:rounded-(--w-radius-mark) [&_:not(pre)>code]:bg-(--w-color-bg-code) [&_:not(pre)>code]:px-(--w-inset-3xs) [&_:not(pre)>code]:py-(--w-inset-4xs) [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.875em] [&_:not(pre)>code]:text-(--w-color-text-code)',
  '[&_pre]:overflow-x-auto [&_pre]:rounded-(--w-radius-surface) [&_pre]:bg-(--w-color-bg-code) [&_pre]:px-(--w-inset-xl) [&_pre]:py-(--w-inset-lg) [&_pre]:font-mono [&_pre]:text-code [&_pre]:text-(--w-color-text-code)',
  '[&_:is(img,video)]:block [&_:is(img,video)]:h-auto [&_:is(img,video)]:max-w-full [&_:is(img,video)]:rounded-(--w-radius-surface)',
  '[&_hr]:my-(--w-gap-4xl) [&_hr]:border-0 [&_hr]:border-t [&_hr]:border-border',
  '[&_table]:block [&_table]:max-w-full [&_table]:border-collapse [&_table]:overflow-x-auto [&_table]:text-body-sm',
  '[&_:is(th,td)]:border-b [&_:is(th,td)]:border-border [&_:is(th,td)]:px-(--w-inset-md) [&_:is(th,td)]:py-(--w-inset-xs) [&_:is(th,td)]:text-start [&_:is(th,td)]:align-top',
  '[&_th]:font-(--w-font-label-sm-weight) [&_th]:whitespace-nowrap [&_th]:text-fg-muted',
];

/** The type of a long text: headings, lists, quotes, code, tables and pictures. */
export function Prose({ children, className, size = 'md', ...props }: ProseProps) {
  return (
    <div
      data-prose={size}
      className={cn(
        'max-w-(--w-layout-reading) min-w-0 font-body wrap-break-word text-fg *:my-0',
        sizeClasses[size],
        ...elementClasses,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
