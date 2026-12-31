import type { LucideIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Heading } from '@/components/atoms/heading/heading';
import { Icon } from '@/components/atoms/icon/icon';
import { List } from '@/components/atoms/list/list';
import { Text } from '@/components/atoms/text/text';
import { SectionHeader } from '@/components/molecules/section-header/section-header';
import { cn } from '@/lib/cn';

export type FeatureGridColumns = 2 | 3 | 4;
export type FeatureGridTone = 'accent' | 'danger' | 'success';
export type FeatureGridVariant = 'plain' | 'cards';

export interface FeatureGridItem {
  /** A button or a link under everything else. */
  action?: ReactNode;
  /** What it means for the person. */
  description?: ReactNode;
  /** The page of the item; it makes the title a link. */
  href?: string;
  /** A Lucide icon over the title. */
  icon?: LucideIcon;
  /** A stable key. */
  id: string;
  /** A price, a duration or tags. */
  meta?: ReactNode;
  /** What it includes, with a check each. */
  points?: readonly ReactNode[];
  /** The name of the item. */
  title: ReactNode;
}

export interface FeatureGridProps extends Omit<ComponentProps<'section'>, 'title' | 'children'> {
  /** How many columns when there is room; two before that and one on a phone. */
  columns?: FeatureGridColumns;
  /** A short label over the title of the section. */
  eyebrow?: ReactNode;
  /** The number of the section on the page, from 1. */
  index?: number;
  /** One or two sentences under the title of the section. */
  intro?: ReactNode;
  /** The items, in the order shown. */
  items: readonly FeatureGridItem[];
  /** The title of the section; without it each item takes a level 2 heading. */
  title?: ReactNode;
  /** The colour of the icons: `danger` for problems, `success` for gains. */
  tone?: FeatureGridTone;
  /** Leaves the items on the page or puts each one on a surface. */
  variant?: FeatureGridVariant;
}

const columnClasses: Record<FeatureGridColumns, string> = {
  2: '',
  3: '@4xl:grid-cols-3',
  4: '@4xl:grid-cols-4',
};
const toneClasses: Record<FeatureGridTone, string> = {
  accent: 'bg-accent-subtle text-accent-text',
  danger: 'bg-danger-subtle text-danger',
  success: 'bg-(--w-color-status-success-subtle) text-success',
};

/** Things of the same kind in a grid: services, benefits, problems and their solutions. */
export function FeatureGrid({
  className,
  columns = 3,
  eyebrow,
  index,
  intro,
  items,
  title,
  tone = 'accent',
  variant = 'plain',
  ...props
}: FeatureGridProps) {
  return (
    <section data-feature-grid={variant} className={cn('@container min-w-0', className)} {...props}>
      <div className="grid gap-(--w-gap-3xl)">
        {title && <SectionHeader title={title} label={eyebrow} intro={intro} index={index} />}
        <ul
          className={cn(
            'm-0 grid list-none gap-x-(--w-gap-2xl) gap-y-(--w-gap-3xl) p-0 @xl:grid-cols-2',
            columnClasses[columns],
          )}
        >
          {items.map((item) => (
            <li
              key={item.id}
              className={cn(
                'flex min-w-0 flex-col items-start gap-(--w-gap-md)',
                variant === 'cards' &&
                  'rounded-(--w-radius-surface) border border-border bg-surface p-(--w-inset-2xl)',
              )}
            >
              {item.icon && (
                <span
                  className={cn(
                    'inline-grid size-(--w-size-feature-icon) place-items-center rounded-control',
                    toneClasses[tone],
                  )}
                >
                  <Icon icon={item.icon} />
                </span>
              )}
              <Heading level={title ? 3 : 2} variant="heading-sm">
                {item.href ? (
                  <a className="text-inherit no-underline hover:text-link-hover" href={item.href}>
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </Heading>
              {item.description && (
                <Text asChild tone="secondary">
                  <div>{item.description}</div>
                </Text>
              )}
              {item.points && item.points.length > 0 && (
                <List marker="check">
                  {item.points.map((point, position) => (
                    <li key={position}>{point}</li>
                  ))}
                </List>
              )}
              {item.meta && <div>{item.meta}</div>}
              {item.action && <div className="mt-auto pt-(--w-inset-xs)">{item.action}</div>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
