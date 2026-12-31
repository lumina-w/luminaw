import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/atoms/button/button';
import { Heading, type HeadingLevel } from '@/components/atoms/heading/heading';
import { List } from '@/components/atoms/list/list';
import { StatusBadge } from '@/components/atoms/status-badge/status-badge';
import { Text } from '@/components/atoms/text/text';
import { Card, type CardProps } from '@/components/molecules/card/card';
import { ChipList, type ChipListItem } from '@/components/molecules/chip-list/chip-list';
import { Figure, type FigureProps } from '@/components/molecules/figure/figure';
import { cn } from '@/lib/cn';

export type ProductCardStatus = 'live' | 'soon';

export interface ProductCardProps extends Omit<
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
  /** Where the person goes next: the address and the text of the button. */
  action: { href: string; label: string };
  /** Short facts under the features, such as where it runs. */
  chips?: readonly ChipListItem[];
  /** What the product does, in two or three lines. */
  description: string;
  /** What the product can do, one line each. */
  features: readonly string[];
  /** The name of the list of features. */
  featuresLabel: string;
  /** The level of the title in the outline of the page. */
  headingLevel?: HeadingLevel;
  /** A picture of the product. */
  image?: Pick<FigureProps, 'alt' | 'src'>;
  /** A last line in a quieter voice, such as the terms. */
  note: string;
  /** Whether people can use it today or not yet. */
  status: ProductCardStatus;
  /** The text of the status, such as "Available". */
  statusLabel: string;
  /** What the product is, in one line. */
  tagline: string;
  /** The name of the product. */
  title: string;
}

/** A product with its status, what it does and the way to it. */
export function ProductCard({
  action,
  chips,
  className,
  description,
  features,
  featuresLabel,
  headingLevel = 2,
  image,
  note,
  status,
  statusLabel,
  tagline,
  title,
  ...props
}: ProductCardProps) {
  const live = status === 'live';
  return (
    <Card
      data-product-card={status}
      bodyClassName="items-start"
      className={cn(
        'flex flex-col items-start gap-4 p-9',
        live ? 'border-t-3 border-t-success' : 'border-dashed',
        className,
      )}
      media={image && <Figure {...image} ratio="og" />}
      mediaClassName="w-full max-md:-mx-9 max-md:-mt-9 max-md:w-[calc(100%+72px)]"
      mediaPlacement="inset"
      {...props}
    >
      <StatusBadge tone={live ? 'success' : 'warning'}>{statusLabel}</StatusBadge>
      <Heading level={headingLevel} variant="heading-md">
        {title}
      </Heading>
      <Text variant="body-lg" className="-mt-1.5">
        {tagline}
      </Text>
      <Text tone="secondary">{description}</Text>
      <Text asChild variant="label-sm">
        <div>{featuresLabel}</div>
      </Text>
      <List aria-label={featuresLabel} marker="dot">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </List>
      {chips && chips.length > 0 && <ChipList items={chips} />}
      <Button
        asChild
        className={live ? undefined : 'mt-2'}
        icon={ArrowRight}
        variant={live ? 'primary' : 'secondary'}
      >
        <a href={action.href}>{action.label}</a>
      </Button>
      <Text asChild variant="caption" tone="secondary">
        <em>{note}</em>
      </Text>
    </Card>
  );
}
