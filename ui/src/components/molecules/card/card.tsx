import { ArrowRight } from 'lucide-react';
import { Slot } from '@radix-ui/react-slot';
import {
  cloneElement,
  isValidElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { cn } from '@/lib/cn';
import { Badge } from '@/components/atoms/badge/badge';
import { StatusBadge } from '@/components/atoms/status-badge';
import { Button } from '@/components/atoms/button';
import { IconButton } from '@/components/atoms/icon-button';
import { IndexNumber } from '@/components/atoms/index-number';
import { List } from '@/components/atoms/list';
import { StatusDot } from '@/components/atoms/status-dot/status-dot';
import { Heading } from '@/components/atoms/heading';
import { Text } from '@/components/atoms/text';
import { Link } from '@/components/atoms/link';
import { Figure, type FigureProps } from '@/components/molecules/figure/figure';
import { Byline, type BylineProps } from '@/components/molecules/byline/byline';
import { ChipList, type ChipListItem } from '@/components/molecules/chip-list/chip-list';
import { Meta, type MetaItem } from '@/components/molecules/meta/meta';
import {
  ProjectBrief,
  type ProjectBriefItem,
} from '@/components/molecules/project-brief/project-brief';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  /** Render the only child, such as a `section`, instead of an `article`. */
  asChild?: boolean;
  ref?: Ref<HTMLElement>;
  /** A flat card can sit inside an already bordered surface. */
  variant?: 'bordered' | 'flat';
  /** Optional image or other visual content. */
  media?: ReactNode;
  /** Place media at the edge or inside the card padding. */
  mediaPlacement?: 'edge' | 'inset';
  /** `spacious` for a lone panel such as a sign-in card: `inset-3xl` instead of `inset-2xl`. */
  padding?: 'default' | 'spacious';
}

type CardImage = Pick<FigureProps, 'src' | 'alt'>;

export interface ProductCardProps {
  image?: CardImage;
  status: 'live' | 'soon';
  statusLabel: string;
  title: string;
  tagline: string;
  description: string;
  featuresLabel: string;
  features: readonly string[];
  chips?: readonly ChipListItem[];
  action: { href: string; label: string };
  note: string;
}
export function ProductCard({
  image,
  status,
  statusLabel,
  title,
  tagline,
  description,
  featuresLabel,
  features,
  chips,
  action,
  note,
}: ProductCardProps) {
  return (
    <Card
      className={cn('w-product-card', `w-product-card--${status}`)}
      media={image && <Figure {...image} ratio="og" />}
      mediaPlacement="inset"
    >
      <StatusBadge tone={status === 'live' ? 'success' : 'warning'}>{statusLabel}</StatusBadge>
      <Heading level={2} variant="heading-md" className="w-product-card__title">
        {title}
      </Heading>
      <Text variant="body-lg" className="w-product-card__tagline">
        {tagline}
      </Text>
      <Text tone="secondary" className="w-product-card__description">
        {description}
      </Text>
      <Text asChild variant="label-sm">
        <div>{featuresLabel}</div>
      </Text>
      <List marker="dot" className="w-product-card__features">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </List>
      {chips && chips.length > 0 && <ChipList items={chips} />}
      <div className="w-product-card__actions">
        <Button asChild icon={ArrowRight} variant={status === 'live' ? 'primary' : 'secondary'}>
          <a href={action.href}>{action.label}</a>
        </Button>
      </div>
      <Text asChild variant="caption" tone="secondary" className="w-product-card__note">
        <em>{note}</em>
      </Text>
    </Card>
  );
}

export interface ArticleCardProps {
  image: CardImage;
  category: { label: string; href: string };
  title: string;
  href: string;
  description: string;
  author: BylineProps;
  meta?: MetaItem[];
  featured?: boolean;
  featuredLabel?: string;
  featuredMeta?: ReactNode;
  readLabel?: string;
  tall?: boolean;
  layout?: 'grid' | 'horizontal';
  saved: boolean;
  saveLabel: string;
  onSave: () => void;
}
export function ArticleCard({
  image,
  category,
  title,
  href,
  description,
  author,
  meta,
  featured = false,
  featuredLabel,
  featuredMeta,
  readLabel,
  tall = false,
  layout = 'grid',
  saved,
  saveLabel,
  onSave,
}: ArticleCardProps) {
  if (featured) {
    return (
      <Card
        className="w-article-featured"
        media={
          <a href={href} aria-label={title}>
            <Figure {...image} ratio="4/5" />
          </a>
        }
      >
        <div className="w-article-featured__meta">
          {featuredLabel && <Badge>{featuredLabel}</Badge>}
          {meta?.length ? (
            <Meta items={meta} />
          ) : (
            featuredMeta && <Meta items={[{ id: 'featured-meta', children: featuredMeta }]} />
          )}
        </div>
        <Heading level={2} variant="display-sm" className="w-article-featured__title">
          <a href={href}>{title}</a>
        </Heading>
        <Text variant="body-lg" tone="secondary" className="w-article-featured__description">
          {description}
        </Text>
        <div className="w-article-featured__footer">
          <Byline {...author} size="md" />
          <div className="w-article-featured__actions">
            {readLabel && (
              <Button asChild variant="ghost">
                <a href={href}>{readLabel}</a>
              </Button>
            )}
            <IconButton
              aria-label={saveLabel}
              icon="bookmark-simple"
              pressed={saved}
              pressedIcon="bookmark-simple-fill"
              variant="secondary"
              onClick={onSave}
            />
          </div>
        </div>
      </Card>
    );
  }
  return (
    <Card
      className={cn(
        'w-article-card',
        featured && 'w-article-card--featured',
        tall && 'w-article-card--tall',
        layout === 'horizontal' && 'w-article-card--horizontal',
      )}
      media={<Figure {...image} ratio="4/3" />}
    >
      <Link className="w-article-card__category" href={category.href}>
        <Text asChild variant="label-sm" tone="link">
          <span>{category.label}</span>
        </Text>
      </Link>
      {meta && meta.length > 0 && <Meta items={meta} />}
      <Heading level={3} variant="heading-sm" className="w-article-card__title">
        <a href={href}>{title}</a>
      </Heading>
      <Text tone="secondary" className="w-article-card__description">
        {description}
      </Text>
      <div className="w-article-card__footer">
        <Byline {...author} />
        <IconButton
          aria-label={saveLabel}
          icon="bookmark-simple"
          pressed={saved}
          pressedIcon="bookmark-simple-fill"
          variant="secondary"
          onClick={onSave}
        />
      </div>
    </Card>
  );
}

export interface ProjectCardProps {
  image?: CardImage;
  index: number;
  status: string;
  title: string;
  href: string;
  linkLabel: string;
  featured?: boolean;
  wide?: boolean;
  featuredLabel?: string;
  brief: readonly ProjectBriefItem[];
  stack: string;
}
export function ProjectCard({
  image,
  index,
  status,
  title,
  href,
  linkLabel,
  featured = false,
  wide = false,
  featuredLabel,
  brief,
  stack,
}: ProjectCardProps) {
  return (
    <Card
      className={cn(
        'w-project-card',
        featured && 'w-project-card--featured',
        wide && 'w-project-card--wide',
      )}
      media={image && <Figure {...image} ratio="og" />}
    >
      {featured && featuredLabel && (
        <Badge className="w-project-card__featured">{featuredLabel}</Badge>
      )}
      <div className="w-project-card__meta">
        <IndexNumber value={index} />
        <StatusDot>{status}</StatusDot>
      </div>
      <Heading level={2} variant="heading-xl" className="w-project-card__title">
        {title}
      </Heading>
      <ProjectBrief compact items={brief} />
      <Text variant="caption" tone="secondary" className="w-project-card__stack">
        {stack}
      </Text>
      <Button asChild variant="ghost">
        <a href={href}>{linkLabel}</a>
      </Button>
    </Card>
  );
}
/** A surface for one piece of content; links and actions remain separate controls. */
export function Card({
  asChild = false,
  variant = 'bordered',
  media,
  mediaPlacement = 'edge',
  padding = 'default',
  className,
  children,
  ...props
}: CardProps) {
  const rootProps = {
    className: cn(
      'w-card',
      `w-card--${variant}`,
      padding === 'spacious' && 'w-card--spacious',
      Boolean(media) && 'w-card--media',
      Boolean(media) && `w-card--media-${mediaPlacement}`,
      className,
    ),
    ...props,
  };
  const content = (inner: ReactNode) =>
    media ? (
      <>
        <div className="w-card__media">{media}</div>
        <div className="w-card__body">{inner}</div>
      </>
    ) : (
      inner
    );
  if (asChild && isValidElement(children)) {
    // The child becomes the card, so the media and the body go inside it.
    const child = children as ReactElement<{ children?: ReactNode }>;
    return (
      <Slot {...rootProps}>{cloneElement(child, undefined, content(child.props.children))}</Slot>
    );
  }
  return <article {...rootProps}>{content(children)}</article>;
}
