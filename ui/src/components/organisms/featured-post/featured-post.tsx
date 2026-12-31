import { ArrowRight } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Button } from '@/components/atoms/button/button';
import { Eyebrow } from '@/components/atoms/eyebrow/eyebrow';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { Byline, type BylineProps } from '@/components/molecules/byline/byline';
import { Figure, type FigureProps } from '@/components/molecules/figure/figure';
import { Meta, type MetaItem } from '@/components/molecules/meta/meta';
import { cn } from '@/lib/cn';
import { stretchedLink } from '@/lib/stretched-link';

export interface FeaturedPostProps extends Omit<ComponentProps<'article'>, 'title' | 'children'> {
  /** Any other visual in place of the image, such as a drawing. */
  art?: ReactNode;
  /** Who wrote it. */
  author?: BylineProps;
  /** What it is about, in one or two sentences. */
  description?: ReactNode;
  /** "Featured", or the category. */
  eyebrow?: ReactNode;
  /** The address of the article. */
  href: string;
  /** The cover. */
  image?: Pick<FigureProps, 'alt' | 'src'>;
  /** The level of the title. */
  level?: 2 | 3;
  /** The date, the time it takes to read and similar facts. */
  meta?: MetaItem[];
  /** The text of the button, such as "Read the article". */
  readLabel: string;
  /** The title of the article; it is the link of the whole block. */
  title: string;
}

/** The main story of a blog: a large picture beside its title, summary and author. */
export function FeaturedPost({
  art,
  author,
  className,
  description,
  eyebrow,
  href,
  image,
  level = 2,
  meta,
  readLabel,
  title,
  ...props
}: FeaturedPostProps) {
  const visual = art ?? (image && <Figure {...image} ratio="16/9" />);
  return (
    <article className={cn('group @container relative min-w-0', className)} {...props}>
      <div
        className={cn(
          'grid items-center gap-(--w-gap-2xl)',
          Boolean(visual) && '@3xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] @3xl:gap-(--w-gap-4xl)',
        )}
      >
        {visual && <div className="min-w-0">{visual}</div>}
        <div className="grid min-w-0 justify-items-start gap-(--w-gap-md)">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Heading level={level} variant="heading-xl">
            <a className={stretchedLink} href={href}>
              {title}
            </a>
          </Heading>
          {description && (
            <Text asChild variant="body-lg" tone="secondary">
              <div>{description}</div>
            </Text>
          )}
          {author && (
            <Byline
              {...author}
              className={cn('relative z-(--w-z-index-raised)', author.className)}
            />
          )}
          {meta && meta.length > 0 && <Meta items={meta} />}
          <Button asChild variant="secondary" icon={ArrowRight}>
            <span aria-hidden="true">{readLabel}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
