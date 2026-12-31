import type { ComponentProps, ReactNode } from 'react';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { Figure, type FigureProps } from '@/components/molecules/figure/figure';
import { Meta, type MetaItem } from '@/components/molecules/meta/meta';
import { cn } from '@/lib/cn';
import { stretchedLink } from '@/lib/stretched-link';

export interface RelatedPost {
  /** What it is about, in a line. */
  description?: ReactNode;
  /** The address of the article. */
  href: string;
  /** A stable key. */
  id: string;
  /** The cover. */
  image?: Pick<FigureProps, 'alt' | 'src'>;
  /** The date, the time it takes to read and similar facts. */
  meta?: MetaItem[];
  /** The title of the article. */
  title: string;
}

export interface RelatedPostsProps extends Omit<ComponentProps<'section'>, 'title' | 'children'> {
  /** The articles; with none the section is not there. */
  items: readonly RelatedPost[];
  /** The level of the title of the section; each article takes the next one. */
  level?: 2 | 3;
  /** The title of the section. */
  title: ReactNode;
}

/** What to read next: two or three articles after the one that ends. */
export function RelatedPosts({ className, items, level = 2, title, ...props }: RelatedPostsProps) {
  if (items.length === 0) return null;
  return (
    <section className={cn('@container min-w-0', className)} {...props}>
      <div className="grid gap-(--w-gap-2xl)">
        <Heading level={level} variant="heading-md">
          {title}
        </Heading>
        <ul className="m-0 grid list-none gap-x-(--w-gap-2xl) gap-y-(--w-gap-3xl) p-0 @xl:grid-cols-2 @4xl:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="group relative grid min-w-0 content-start gap-(--w-gap-xs)"
            >
              {item.image && <Figure {...item.image} className="mb-2" ratio="16/9" />}
              <Heading level={level === 2 ? 3 : 4} variant="heading-xs">
                <a className={stretchedLink} href={item.href}>
                  {item.title}
                </a>
              </Heading>
              {item.description && (
                <Text asChild variant="body-sm" tone="secondary">
                  <div>{item.description}</div>
                </Text>
              )}
              {item.meta && item.meta.length > 0 && <Meta items={item.meta} />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
