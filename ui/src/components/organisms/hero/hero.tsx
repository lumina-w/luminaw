import type { ComponentProps, ReactNode } from 'react';
import { Eyebrow } from '@/components/atoms/eyebrow/eyebrow';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type HeroAlign = 'start' | 'center';

export interface HeroProps extends Omit<ComponentProps<'section'>, 'title' | 'children'> {
  /** One or two buttons, the main one last. */
  actions?: ReactNode;
  /** Centres the text of a hero with no visual. */
  align?: HeroAlign;
  /** One or two lines that explain the promise. */
  description?: ReactNode;
  /** Who you are or what the page is about, over the title. */
  eyebrow?: ReactNode;
  /** A portrait, a product shot or an illustration, beside the text. */
  media?: ReactNode;
  /** The proof under the buttons: logos of clients, figures, a rating. */
  proof?: ReactNode;
  /** The promise of the page. */
  title: ReactNode;
}

/** The opening of a page: the promise, a line that explains it, the actions and a visual. */
export function Hero({
  actions,
  align = 'start',
  className,
  description,
  eyebrow,
  media,
  proof,
  title,
  ...props
}: HeroProps) {
  const centred = align === 'center';
  return (
    <section
      data-hero={media ? 'split' : align}
      className={cn('@container min-w-0', className)}
      {...props}
    >
      <div
        className={cn(
          'grid items-center gap-(--w-gap-4xl) py-(--w-layout-section-compact) @4xl:py-(--w-layout-section)',
          Boolean(media) && '@4xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] @4xl:gap-(--w-gap-6xl)',
        )}
      >
        <div
          className={cn(
            'grid min-w-0 gap-(--w-gap-xl)',
            centred ? 'justify-items-center text-center' : 'justify-items-start',
          )}
        >
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Heading level={1} variant={media ? 'display-lg' : 'display-xl'}>
            {title}
          </Heading>
          {description && (
            <Text asChild variant="lead" tone="secondary">
              <div className="max-w-(--w-layout-reading)">{description}</div>
            </Text>
          )}
          {actions && (
            <div
              className={cn(
                'mt-(--w-gap-xs) flex w-full flex-col-reverse gap-(--w-gap-md) @md:flex-row @md:flex-wrap-reverse',
                centred && 'justify-center',
              )}
            >
              {actions}
            </div>
          )}
          {proof && <div className="mt-(--w-gap-lg) w-full">{proof}</div>}
        </div>
        {media && <div className="min-w-0 [&_img]:object-contain">{media}</div>}
      </div>
    </section>
  );
}
