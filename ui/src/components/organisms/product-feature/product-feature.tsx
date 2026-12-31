import type { ComponentProps, ReactNode } from 'react';
import { List } from '@/components/atoms/list/list';
import { SectionHeader } from '@/components/molecules/section-header/section-header';
import { cn } from '@/lib/cn';

export interface ProductFeatureProps extends Omit<ComponentProps<'section'>, 'title' | 'children'> {
  /** One or two buttons under the text. */
  actions?: ReactNode;
  /** What it does for the person. */
  description?: ReactNode;
  /** A short label over the title. */
  eyebrow?: ReactNode;
  /** The number of the section on the page, from 1. */
  index?: number;
  /** A screenshot, a figure or a drawing, beside the text. */
  media?: ReactNode;
  /** What it includes, with a check each. */
  points?: readonly ReactNode[];
  /** Puts the visual before the text when they are side by side. */
  reverse?: boolean;
  /** The capability. */
  title: ReactNode;
}

/** One capability of a product in depth: its text and points beside a visual. */
export function ProductFeature({
  actions,
  className,
  description,
  eyebrow,
  index,
  media,
  points,
  reverse = false,
  title,
  ...props
}: ProductFeatureProps) {
  return (
    <section
      data-product-feature={reverse ? 'reverse' : ''}
      className={cn('@container min-w-0', className)}
      {...props}
    >
      <div
        className={cn(
          'grid items-center gap-(--w-gap-3xl)',
          Boolean(media) && '@4xl:grid-cols-2 @4xl:gap-(--w-gap-6xl)',
        )}
      >
        <div className="grid min-w-0 gap-(--w-gap-xl)">
          <SectionHeader title={title} label={eyebrow} index={index} intro={description} />
          {points && points.length > 0 && (
            <List marker="check">
              {points.map((point, position) => (
                <li key={position}>{point}</li>
              ))}
            </List>
          )}
          {actions && <div className="flex flex-wrap gap-(--w-gap-md)">{actions}</div>}
        </div>
        {media && (
          <div className={cn('min-w-0 [&_img]:object-contain', reverse && '@4xl:-order-1')}>
            {media}
          </div>
        )}
      </div>
    </section>
  );
}
