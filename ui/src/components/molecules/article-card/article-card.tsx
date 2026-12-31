import { Bookmark, BookmarkCheck } from 'lucide-react';
import type { ReactNode } from 'react';
import { Badge } from '@/components/atoms/badge/badge';
import { Button } from '@/components/atoms/button/button';
import { Heading, type HeadingLevel } from '@/components/atoms/heading/heading';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { Link } from '@/components/atoms/link/link';
import { Text } from '@/components/atoms/text/text';
import { Byline, type BylineProps } from '@/components/molecules/byline/byline';
import { Card, type CardProps } from '@/components/molecules/card/card';
import { Figure, type FigureProps } from '@/components/molecules/figure/figure';
import { Meta, type MetaItem } from '@/components/molecules/meta/meta';
import { cn } from '@/lib/cn';

export type ArticleCardLayout = 'grid' | 'horizontal';

export interface ArticleCardProps extends Omit<
  CardProps,
  | 'asChild'
  | 'bodyClassName'
  | 'children'
  | 'media'
  | 'mediaClassName'
  | 'mediaPlacement'
  | 'padding'
  | 'title'
  | 'variant'
> {
  /** Who wrote it: a name, a photo and a line under it. */
  author: BylineProps;
  /** The section of the blog it belongs to, with its address. */
  category: { href: string; label: string };
  /** What the article is about; a card in a grid shows two lines of it. */
  description: string;
  /** Shows it large, at the top of the blog, with the image beside the text. */
  featured?: boolean;
  /** The text of the badge of a featured article. */
  featuredLabel?: string;
  /** One fact of a featured article that has no `meta`. */
  featuredMeta?: ReactNode;
  /** The level of the title: 2 when featured and 3 otherwise. */
  headingLevel?: HeadingLevel;
  /** The address of the article. */
  href: string;
  /** The cover. */
  image: Pick<FigureProps, 'alt' | 'src'>;
  /** Stacks the image and the text, or puts them side by side from 768 px. */
  layout?: ArticleCardLayout;
  /** The facts of the article: its date and how long it takes to read. */
  meta?: MetaItem[];
  /** Called when the person saves the article or takes it out. */
  onSave: () => void;
  /** The text of the link of a featured article, such as "Read the article". */
  readLabel?: string;
  /** What the save button does now: "Save the article" or "Remove from saved". */
  saveLabel: string;
  /** Whether the person saved the article. */
  saved: boolean;
  /** Takes two rows of a grid from 1024 px. */
  tall?: boolean;
  /** The title of the article. */
  title: string;
}

/** An article of a blog: its cover, its title as the link, who wrote it and a button to save it. */
export function ArticleCard({
  author,
  category,
  className,
  description,
  featured = false,
  featuredLabel,
  featuredMeta,
  headingLevel = featured ? 2 : 3,
  href,
  image,
  layout = 'grid',
  meta,
  onSave,
  readLabel,
  saveLabel,
  saved,
  tall = false,
  title,
  ...props
}: ArticleCardProps) {
  const save = (
    <IconButton
      aria-label={saveLabel}
      icon={Bookmark}
      onClick={onSave}
      pressed={saved}
      pressedIcon={BookmarkCheck}
      variant="secondary"
    />
  );
  const link = (
    <a className="text-inherit no-underline" href={href}>
      {title}
    </a>
  );
  if (featured) {
    return (
      <Card
        data-article-card="featured"
        bodyClassName="gap-5.5 px-6 py-8 lg:px-10 lg:py-12"
        className={cn('border-0 border-b lg:grid lg:grid-cols-2', className)}
        media={
          <a aria-label={title} className="lg:block lg:h-full" href={href}>
            <Figure
              {...image}
              className="lg:block lg:h-full [&>[data-figure-frame]]:aspect-5/4 [&>[data-figure-frame]]:border-0 lg:[&>[data-figure-frame]]:aspect-auto lg:[&>[data-figure-frame]]:h-full lg:[&>[data-figure-frame]]:min-h-135"
            />
          </a>
        }
        mediaClassName="lg:border-e lg:border-b-0"
        {...props}
      >
        <div className="flex items-center gap-2.5">
          {featuredLabel && <Badge>{featuredLabel}</Badge>}
          {meta?.length ? (
            <Meta items={meta} />
          ) : (
            featuredMeta && <Meta items={[{ id: 'featured-meta', children: featuredMeta }]} />
          )}
        </div>
        <Heading level={headingLevel} variant="display-sm" className="max-w-[20ch]">
          {link}
        </Heading>
        <Text variant="body-lg" tone="secondary" className="max-w-[54ch]">
          {description}
        </Text>
        <div className="mt-auto flex flex-col gap-5.5">
          <Byline {...author} size="md" />
          <div className="flex items-center justify-between gap-2.5">
            {readLabel && (
              <Button asChild variant="ghost">
                <a href={href}>{readLabel}</a>
              </Button>
            )}
            {save}
          </div>
        </div>
      </Card>
    );
  }
  const horizontal = layout === 'horizontal';
  return (
    <Card
      data-article-card={layout}
      bodyClassName={cn(
        'gap-2.5 px-5.5 pt-5 pb-6',
        horizontal && 'md:gap-1.5 md:py-7 md:ps-0 md:pe-6',
      )}
      className={cn(
        'border-s-0 border-t-0',
        horizontal && 'md:grid md:grid-cols-[minmax(0,30%)_minmax(0,1fr)] md:gap-8',
        tall && !horizontal && 'lg:row-span-2',
        className,
      )}
      media={
        <Figure
          {...image}
          ratio="4/3"
          className={cn(
            '[&>[data-figure-frame]]:border-0',
            horizontal &&
              'md:h-full md:[&>[data-figure-frame]]:aspect-auto md:[&>[data-figure-frame]]:h-full',
            tall &&
              !horizontal &&
              'lg:[&>[data-figure-frame]]:aspect-auto lg:[&>[data-figure-frame]]:min-h-90',
          )}
        />
      }
      mediaClassName={horizontal ? 'w-full md:border' : 'w-full md:w-2/5'}
      {...props}
    >
      <Link className="self-start" href={category.href} variant="standalone">
        <Text asChild variant="label-sm" tone="link">
          <span>{category.label}</span>
        </Text>
      </Link>
      {meta && meta.length > 0 && <Meta items={meta} />}
      <Heading level={headingLevel} variant="heading-sm">
        {link}
      </Heading>
      <Text tone="secondary" className="line-clamp-2">
        {description}
      </Text>
      <div className="mt-auto flex items-center justify-between gap-2.5 border-t border-border pt-3.5">
        <Byline {...author} />
        {save}
      </div>
    </Card>
  );
}
