import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type FigureRatio = '1/1' | '16/9' | '4/3' | '4/5' | 'auto' | 'og';

export interface FigureProps extends Omit<ComponentProps<'img'>, 'className'> {
  /** Draws a blue bar under the image: a portrait or a featured picture. */
  accentBar?: boolean;
  /** What the image shows; empty only when the caption already says it. */
  alt: string;
  /** A line under the image: what it is or where it comes from. */
  caption?: ReactNode;
  /** Classes for the figure, such as its width. */
  className?: string;
  /** The proportion of the frame, which crops the image; `og` is the 1200 by 630 social card. */
  ratio?: FigureRatio;
  /** The address of the image. */
  src: string;
}

const ratioClasses: Record<FigureRatio, string> = {
  '1/1': 'aspect-square',
  '16/9': 'aspect-video',
  '4/3': 'aspect-4/3',
  '4/5': 'aspect-4/5',
  auto: '',
  og: 'aspect-[1200/630]',
};

/** An image in a frame that keeps its place while it loads, with an optional caption. */
export function Figure({
  accentBar = false,
  alt,
  caption,
  className,
  loading = 'lazy',
  ratio = 'auto',
  ...props
}: FigureProps) {
  return (
    <figure data-figure="" className={cn('m-0 grid gap-2.5', className)}>
      <div
        data-figure-frame={ratio}
        className={cn(
          'overflow-hidden border border-border bg-subtle',
          ratioClasses[ratio],
          accentBar && 'border-b-(length:--w-border-width-bar) border-b-accent',
        )}
      >
        <img alt={alt} className="block size-full object-cover" loading={loading} {...props} />
      </div>
      {caption && (
        <figcaption className="font-body text-caption-sm text-fg-muted">{caption}</figcaption>
      )}
    </figure>
  );
}
