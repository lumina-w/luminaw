import type { ComponentProps, ReactNode } from 'react';
import { Badge } from '@/components/atoms/badge/badge';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { Figure, type FigureProps } from '@/components/molecules/figure/figure';
import { cn } from '@/lib/cn';
import { stretchedLink } from '@/lib/stretched-link';

export interface ProjectGridItem {
  /** What it is, in one or two lines. */
  description?: ReactNode;
  /** The page of the project. */
  href: string;
  /** A stable key. */
  id: string;
  /** A picture of the result. */
  image?: Pick<FigureProps, 'alt' | 'src'>;
  /** The year or the client, over the title. */
  meta?: ReactNode;
  /** The tools, the sector or the role. */
  tags?: readonly string[];
  /** The name of the project. */
  title: string;
}

export interface ProjectGridProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Gives the first project the whole width when there is room. */
  featuredFirst?: boolean;
  /** The projects, in the order shown. */
  items: readonly ProjectGridItem[];
  /** The level of the title of each project. */
  level?: 2 | 3;
}

/** Projects with their picture; the whole of each one opens its page. */
export function ProjectGrid({
  className,
  featuredFirst = false,
  items,
  level = 2,
  ...props
}: ProjectGridProps) {
  return (
    <div className={cn('@container min-w-0', className)} {...props}>
      <ul className="m-0 grid list-none gap-x-(--w-gap-2xl) gap-y-(--w-gap-4xl) p-0 @2xl:grid-cols-2">
        {items.map((item, position) => {
          const featured = featuredFirst && position === 0;
          return (
            <li
              key={item.id}
              data-project={featured ? 'featured' : ''}
              className={cn(
                'group relative grid min-w-0 content-start gap-(--w-gap-lg)',
                featured && '@2xl:col-span-2',
                featured &&
                  item.image &&
                  '@4xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] @4xl:items-center @4xl:gap-(--w-gap-4xl)',
              )}
            >
              {item.image && (
                <Figure {...item.image} ratio="16/9" className="[&_img]:object-contain" />
              )}
              <div className="grid min-w-0 gap-(--w-gap-xs)">
                {item.meta && (
                  <Text asChild variant="caption" tone="secondary">
                    <div>{item.meta}</div>
                  </Text>
                )}
                <Heading level={level} variant="heading-md">
                  <a className={stretchedLink} href={item.href}>
                    {item.title}
                  </a>
                </Heading>
                {item.description && (
                  <Text asChild tone="secondary">
                    <div>{item.description}</div>
                  </Text>
                )}
                {item.tags && item.tags.length > 0 && (
                  <div className="mt-(--w-gap-3xs) flex flex-wrap gap-(--w-gap-xs)">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="subtle">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
