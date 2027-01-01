import type { ComponentProps, ReactNode } from 'react';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { Card } from '@/components/molecules/card/card';
import { cn } from '@/lib/cn';

export interface AuthPanelProps extends Omit<ComponentProps<'section'>, 'title'> {
  /** The form of this step. */
  children: ReactNode;
  /** What this step asks for, in one sentence. */
  description?: ReactNode;
  /** The legal text or a way back, under a line. */
  footer?: ReactNode;
  /** The logo at the start and the language and the theme at the end. */
  header?: ReactNode;
  /** The only level 1 heading of the page; left out when the form brings it, as Invitation does. */
  title?: ReactNode;
  /** `regular` for a short form and `compact`, wider, for one with two columns or a code. */
  width?: 'regular' | 'compact';
}

const widthClasses = {
  regular: 'w-fit min-w-[min(var(--w-layout-panel-narrow),100%)]',
  compact: 'w-[min(calc(var(--w-layout-panel-narrow)*1.375),100%)]',
} as const;

/** The card of every page before signing in; the page puts it in the centre. */
export function AuthPanel({
  children,
  className,
  description,
  footer,
  header,
  title,
  width = 'regular',
  ...props
}: AuthPanelProps) {
  return (
    <Card
      asChild
      padding="spacious"
      className={cn(
        'grid max-w-full grid-cols-1 gap-(--w-gap-2xl)',
        widthClasses[width],
        className,
      )}
    >
      <section data-width={width} {...props}>
        {header && (
          <div
            data-part="header"
            className="flex flex-wrap items-center justify-between gap-(--w-gap-md)"
          >
            {header}
          </div>
        )}
        {(title || description) && (
          <div className="grid gap-(--w-gap-xs)">
            {title && (
              <Heading level={1} variant="heading-md">
                {title}
              </Heading>
            )}
            {description && <Text tone="secondary">{description}</Text>}
          </div>
        )}
        {children}
        {footer && (
          <div data-part="footer" className="border-t border-border pt-(--w-inset-lg)">
            {footer}
          </div>
        )}
      </section>
    </Card>
  );
}
