import type { ComponentProps, ReactNode } from 'react';
import { Eyebrow } from '@/components/atoms/eyebrow/eyebrow';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type StatementAlign = 'start' | 'center';
export type StatementTone = 'default' | 'inverse';

export interface StatementProps extends Omit<ComponentProps<'section'>, 'title'> {
  /** Puts the text at the start or in the centre. */
  align?: StatementAlign;
  /** The paragraphs that develop the sentence. */
  children?: ReactNode;
  /** A short label over the sentence. */
  eyebrow?: ReactNode;
  /** A signature, a figure or an action under the text. */
  footer?: ReactNode;
  /** The one sentence that carries the section. */
  title: ReactNode;
  /** `inverse` sets it on a dark band, to break the rhythm of the page. */
  tone?: StatementTone;
}

/** A large sentence with its development: a manifesto, a problem, a belief. */
export function Statement({
  align = 'start',
  children,
  className,
  eyebrow,
  footer,
  title,
  tone = 'default',
  ...props
}: StatementProps) {
  return (
    <section
      data-statement={tone}
      data-surface={tone === 'inverse' ? 'dark' : undefined}
      className={cn(
        'grid min-w-0 gap-(--w-gap-xl) py-(--w-layout-section-compact)',
        tone === 'inverse' &&
          'rounded-(--w-radius-surface) bg-canvas px-(--w-layout-gutter) text-fg',
        align === 'center' && 'justify-items-center text-center',
        className,
      )}
      {...props}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading level={2} variant="display-md" className="max-w-(--w-layout-reading)">
        {title}
      </Heading>
      {children && (
        <Text asChild variant="body-lg" tone="secondary">
          <div className="grid max-w-(--w-layout-reading) gap-(--w-gap-lg)">{children}</div>
        </Text>
      )}
      {footer && <div>{footer}</div>}
    </section>
  );
}
