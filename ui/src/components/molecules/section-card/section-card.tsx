import type { ComponentProps, ReactNode } from 'react';
import { Heading, type HeadingLevel } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { Card } from '@/components/molecules/card/card';
import { cn } from '@/lib/cn';

export interface SectionCardProps extends Omit<ComponentProps<'section'>, 'title'> {
  /** The actions of the section, at the end of the header; small buttons. */
  actions?: ReactNode;
  /** A Badge or a count after the title. */
  badge?: ReactNode;
  /** The content of the section. */
  children: ReactNode;
  /** One sentence under the title. */
  description?: ReactNode;
  /** The level of the heading, from the outline of the page. */
  level?: HeadingLevel;
  /** The title of the section. */
  title: ReactNode;
}

/** A titled section on a card: a panel of a dashboard, a group of settings. */
export function SectionCard({
  actions,
  badge,
  children,
  className,
  description,
  level = 2,
  title,
  ...props
}: SectionCardProps) {
  return (
    <Card asChild className={cn('grid content-start gap-4', className)}>
      <section {...props}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Heading level={level} variant="heading-xs">
              {title}
            </Heading>
            {badge}
          </div>
          {actions && (
            <div data-section-actions="" className="flex flex-wrap gap-2">
              {actions}
            </div>
          )}
          {description && (
            <Text variant="body-sm" tone="secondary" className="col-span-full">
              {description}
            </Text>
          )}
        </div>
        <div className="grid min-w-0 gap-3">{children}</div>
      </section>
    </Card>
  );
}
