import type { ComponentProps, ReactNode } from 'react';
import { Text, type TextStyle } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type QuoteVariant = 'block' | 'pull' | 'statement';

export interface QuoteProps extends Omit<ComponentProps<'figure'>, 'children'> {
  /** Who said it, after a short rule. */
  attribution?: ReactNode;
  /** The words quoted; an `em` inside takes the link colour. */
  children: ReactNode;
  /** The address of the source, kept in the `cite` attribute. */
  source?: string;
  /**
   * `block` inside an article, with a blue rule on its start; `pull` for a short line lifted from
   * the page, between two rules; `statement` for a large line with no rule.
   */
  variant?: QuoteVariant;
}

const looks: Record<QuoteVariant, { root: string; text: TextStyle }> = {
  block: { root: 'border-s-(length:--w-border-width-thick) border-accent ps-6', text: 'quote-sm' },
  pull: {
    root: 'justify-items-center border-y border-border-strong py-8 text-center',
    text: 'quote-md',
  },
  statement: { root: '', text: 'quote-lg' },
};

/** The words of another person, with who said them. */
export function Quote({
  attribution,
  children,
  className,
  source,
  variant = 'block',
  ...props
}: QuoteProps) {
  return (
    <figure
      data-quote={variant}
      className={cn('m-0 grid gap-4', looks[variant].root, className)}
      {...props}
    >
      <Text asChild variant={looks[variant].text}>
        <blockquote cite={source} className="m-0 [&_em]:text-link [&_em]:not-italic">
          {children}
        </blockquote>
      </Text>
      {attribution && (
        <Text asChild tone="secondary" variant="caption-sm">
          <figcaption className="inline-flex items-center gap-3 before:h-px before:w-8 before:bg-current before:content-['']">
            {attribution}
          </figcaption>
        </Text>
      )}
    </figure>
  );
}
