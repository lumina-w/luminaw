import { Slot } from '@radix-ui/react-slot';
import {
  cloneElement,
  type HTMLAttributes,
  isValidElement,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { cn } from '@/lib/cn';

export type CardMediaPlacement = 'edge' | 'inset';
export type CardPadding = 'default' | 'spacious';
export type CardVariant = 'bordered' | 'flat';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Makes its only child the card, such as a `section`, instead of an `article`. */
  asChild?: boolean;
  /** Classes for the box of the content of a card with media, such as its padding. */
  bodyClassName?: string;
  /** What the card is about: a title, its text and its actions. */
  children: ReactNode;
  /** An image or another visual, before the content. */
  media?: ReactNode;
  /** Classes for the box of the media, such as its width. */
  mediaClassName?: string;
  /** Puts the media against the border of the card or inside its padding. */
  mediaPlacement?: CardMediaPlacement;
  /** The space around the content: 24 px, or 32 px for a panel that stands alone. */
  padding?: CardPadding;
  /** The element of the card. */
  ref?: Ref<HTMLElement>;
  /** With a border, or with the surface alone inside a box that already has one. */
  variant?: CardVariant;
}

const paddingClasses: Record<CardPadding, string> = { default: 'p-6', spacious: 'p-8' };

/** A surface for one piece of content. It is no link itself: its links and actions stay apart. */
export function Card({
  asChild = false,
  bodyClassName,
  children,
  className,
  media,
  mediaClassName,
  mediaPlacement = 'edge',
  padding = 'default',
  variant = 'bordered',
  ...props
}: CardProps) {
  const edge = Boolean(media) && mediaPlacement === 'edge';
  const root = {
    'data-card': variant,
    className: cn(
      'bg-surface',
      variant === 'bordered' && 'border border-border',
      Boolean(media) && 'flex flex-col',
      edge ? 'gap-0 p-0' : paddingClasses[padding],
      Boolean(media) && !edge && 'gap-4',
      className,
    ),
    ...props,
  };
  const content = (inner: ReactNode) =>
    media ? (
      <>
        <div
          data-card-media={mediaPlacement}
          className={cn(
            'min-w-0 overflow-hidden [&_img]:block [&_img]:w-full [&_img]:object-contain',
            edge && 'border-b border-border',
            mediaClassName,
          )}
        >
          {media}
        </div>
        <div
          data-card-body=""
          className={cn(
            'flex min-w-0 flex-1 flex-col gap-4',
            edge && paddingClasses[padding],
            bodyClassName,
          )}
        >
          {inner}
        </div>
      </>
    ) : (
      inner
    );
  if (asChild && isValidElement(children)) {
    // The child becomes the card, so the media and the content go inside it.
    const child = children as ReactElement<{ children?: ReactNode }>;
    return <Slot {...root}>{cloneElement(child, undefined, content(child.props.children))}</Slot>;
  }
  return <article {...root}>{content(children)}</article>;
}
