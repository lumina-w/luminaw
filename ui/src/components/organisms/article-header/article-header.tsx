import type { ComponentProps, ReactNode } from 'react';
import { Eyebrow } from '@/components/atoms/eyebrow/eyebrow';
import { Heading } from '@/components/atoms/heading/heading';
import { Link } from '@/components/atoms/link/link';
import { Text } from '@/components/atoms/text/text';
import { Byline, type BylineProps } from '@/components/molecules/byline/byline';
import { Meta, type MetaItem } from '@/components/molecules/meta/meta';
import { cn } from '@/lib/cn';

export interface ArticleHeaderProps extends Omit<ComponentProps<'header'>, 'title' | 'children'> {
  /** The buttons to share or save, at the end of the line of facts. */
  actions?: ReactNode;
  /** Who wrote it. */
  author?: BylineProps;
  /** The section of the blog, a link when it has an address. */
  category?: { href?: string; label: string };
  /** The picture of the article, under the text. */
  cover?: ReactNode;
  /** What the article is about, in one or two sentences. */
  description?: ReactNode;
  /** The date, the time it takes to read and similar facts. */
  meta?: MetaItem[];
  /** The title of the article. */
  title: ReactNode;
}

/** The start of an article: its category, title, summary, author, facts and cover. */
export function ArticleHeader({
  actions,
  author,
  category,
  className,
  cover,
  description,
  meta,
  title,
  ...props
}: ArticleHeaderProps) {
  const hasMeta = meta !== undefined && meta.length > 0;
  return (
    <header className={cn('grid min-w-0 gap-(--w-gap-lg)', className)} {...props}>
      {category && (
        <Eyebrow>
          {category.href ? <Link href={category.href}>{category.label}</Link> : category.label}
        </Eyebrow>
      )}
      <Heading level={1} variant="display-md">
        {title}
      </Heading>
      {description && (
        <Text asChild variant="lead" tone="secondary">
          <div>{description}</div>
        </Text>
      )}
      {(author || hasMeta || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-x-(--w-gap-2xl) gap-y-(--w-gap-md) border-y border-border py-(--w-inset-lg)">
          <div className="flex min-w-0 flex-wrap items-center gap-x-(--w-gap-xl) gap-y-(--w-gap-xs)">
            {author && <Byline {...author} />}
            {hasMeta && <Meta items={meta} />}
          </div>
          {actions && <div className="flex gap-(--w-gap-xs)">{actions}</div>}
        </div>
      )}
      {cover && <div className="mt-(--w-gap-xs) min-w-0">{cover}</div>}
    </header>
  );
}
