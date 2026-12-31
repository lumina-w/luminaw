import type { ComponentProps, ReactNode } from 'react';
import { Eyebrow } from '@/components/atoms/eyebrow/eyebrow';
import { Heading, type HeadingLevel } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type PageHeaderSize = 'lg' | 'md';

export interface PageHeaderProps extends Omit<ComponentProps<'header'>, 'title' | 'children'> {
  /** The buttons of the page, with the main one last. */
  actions?: ReactNode;
  /** What the page is for, in one or two sentences. */
  description?: ReactNode;
  /** A short label over the title, such as the name of the module. */
  eyebrow?: ReactNode;
  /** The level of the title: 1, unless the page already has one. */
  level?: HeadingLevel;
  /** A photo or a logo before the text. */
  media?: ReactNode;
  /** A line of facts under the description. */
  meta?: ReactNode;
  /** `md` for the screens of an app and `lg` for public pages. */
  size?: PageHeaderSize;
  /** Figures under the header, usually a StatGrid. */
  stats?: ReactNode;
  /** The title of the page. */
  title: ReactNode;
}

/** The title of a screen with what goes around it: description, facts, buttons and figures. */
export function PageHeader({
  actions,
  className,
  description,
  eyebrow,
  level = 1,
  media,
  meta,
  size = 'md',
  stats,
  title,
  ...props
}: PageHeaderProps) {
  const large = size === 'lg';
  return (
    <header
      data-page-header={size}
      className={cn(
        '@container min-w-0',
        large && 'pt-(--w-layout-section-compact) pb-(--w-inset-2xl)',
        className,
      )}
      {...props}
    >
      <div className="grid gap-(--w-gap-2xl)">
        <div className="flex flex-wrap items-start gap-(--w-gap-lg)">
          {media && <div className="flex-none">{media}</div>}
          <div className="grid min-w-0 flex-1 gap-(--w-gap-xs)">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <Heading level={level} variant={large ? 'display-sm' : 'heading-lg'}>
              {title}
            </Heading>
            {description && (
              <Text asChild variant={large ? 'lead' : 'body-md'} tone="secondary">
                <div>{description}</div>
              </Text>
            )}
            {meta && <div className="flex flex-wrap items-center gap-(--w-gap-md)">{meta}</div>}
          </div>
          {actions && (
            <div className="flex basis-full flex-wrap items-center gap-(--w-gap-md) @xl:basis-auto">
              {actions}
            </div>
          )}
        </div>
        {stats && <div className="min-w-0">{stats}</div>}
      </div>
    </header>
  );
}
