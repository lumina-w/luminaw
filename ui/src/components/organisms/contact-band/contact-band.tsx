import type { ComponentProps, ReactNode } from 'react';
import { Eyebrow } from '@/components/atoms/eyebrow/eyebrow';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type ContactBandTone = 'subtle' | 'inverse';

export interface ContactBandProps extends Omit<ComponentProps<'section'>, 'title' | 'children'> {
  /** One or two buttons, the main one last. */
  actions: ReactNode;
  /** A line under the title: what happens after the person writes. */
  description?: ReactNode;
  /** An email, a phone or social links under the buttons. */
  details?: ReactNode;
  /** A short label over the title. */
  eyebrow?: ReactNode;
  /** The question or the invitation. */
  title: ReactNode;
  /** A light band, or a dark one with `inverse`. */
  tone?: ContactBandTone;
}

/** The closing invitation of a page: a title, a line and the ways to get in touch. */
export function ContactBand({
  actions,
  className,
  description,
  details,
  eyebrow,
  title,
  tone = 'subtle',
  ...props
}: ContactBandProps) {
  return (
    <section
      data-contact-band={tone}
      data-surface={tone === 'inverse' ? 'dark' : undefined}
      className={cn(
        '@container min-w-0 rounded-(--w-radius-surface) px-(--w-layout-gutter) py-(--w-inset-4xl) text-center md:py-(--w-inset-6xl)',
        tone === 'inverse' ? 'bg-canvas text-fg' : 'bg-subtle',
        className,
      )}
      {...props}
    >
      <div className="grid justify-items-center gap-(--w-gap-2xl)">
        <div className="grid max-w-(--w-layout-reading) justify-items-center gap-(--w-gap-md)">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Heading level={2} variant="display-sm">
            {title}
          </Heading>
          {description && (
            <Text asChild variant="body-lg" tone="secondary">
              <div>{description}</div>
            </Text>
          )}
        </div>
        <div className="flex w-full flex-col-reverse justify-center gap-(--w-gap-md) @md:flex-row @md:flex-wrap-reverse">
          {actions}
        </div>
        {details && <div className="flex flex-wrap justify-center gap-(--w-gap-md)">{details}</div>}
      </div>
    </section>
  );
}
