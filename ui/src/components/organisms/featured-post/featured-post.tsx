import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { Eyebrow } from '@/components/atoms/eyebrow/eyebrow';
import { Heading } from '@/components/atoms/heading';
import { Text } from '@/components/atoms/text';
import { Byline, type BylineProps } from '@/components/molecules/byline/byline';
import { Figure } from '@/components/molecules/figure/figure';
import { Meta, type MetaItem } from '@/components/molecules/meta/meta';
import { cn } from '@/lib/cn';

export interface FeaturedPostProps {
  title: string;
  href: string;
  /** "Featured", or the category. */
  eyebrow?: ReactNode;
  description?: ReactNode;
  image?: { src: string; alt: string };
  /** Any visual in place of an image (generative cover art). */
  art?: ReactNode;
  author?: BylineProps;
  meta?: MetaItem[];
  /** Label of the reading link ("Read the article"). */
  readLabel: string;
  /** Heading level of the title (default 2). */
  level?: 2 | 3;
  className?: string;
}

/** The lead story of a blog home: a large visual beside its title, standfirst and author. */
export function FeaturedPost({
  title,
  href,
  eyebrow,
  description,
  image,
  art,
  author,
  meta,
  readLabel,
  level = 2,
  className,
}: FeaturedPostProps) {
  const visual =
    art ?? (image != null ? <Figure src={image.src} alt={image.alt} ratio="16/9" /> : undefined);
  return (
    <article className={cn('w-featured-post', className)}>
      {visual != null ? <div className="w-featured-post__visual">{visual}</div> : undefined}
      <div className="w-featured-post__body">
        {eyebrow != null ? <Eyebrow>{eyebrow}</Eyebrow> : undefined}
        <Heading level={level} variant="heading-xl">
          <a className="w-featured-post__link" href={href}>
            {title}
          </a>
        </Heading>
        {description != null ? (
          <Text asChild variant="body-lg" tone="secondary">
            <div>{description}</div>
          </Text>
        ) : undefined}
        {author != null ? (
          <Byline {...author} className={cn('relative z-(--w-z-index-raised)', author.className)} />
        ) : undefined}
        {meta != null && meta.length > 0 ? <Meta items={meta} /> : undefined}
        <Button asChild variant="secondary" icon={ArrowRight}>
          <span aria-hidden="true">{readLabel}</span>
        </Button>
      </div>
    </article>
  );
}
