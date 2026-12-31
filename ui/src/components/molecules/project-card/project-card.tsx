import { Badge } from '@/components/atoms/badge/badge';
import { Button } from '@/components/atoms/button/button';
import { Heading, type HeadingLevel } from '@/components/atoms/heading/heading';
import { IndexNumber } from '@/components/atoms/index-number/index-number';
import { StatusDot } from '@/components/atoms/status-dot/status-dot';
import { Text } from '@/components/atoms/text/text';
import { Card, type CardProps } from '@/components/molecules/card/card';
import { Figure, type FigureProps } from '@/components/molecules/figure/figure';
import {
  ProjectBrief,
  type ProjectBriefItem,
} from '@/components/molecules/project-brief/project-brief';
import { cn } from '@/lib/cn';

export interface ProjectCardProps extends Omit<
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
  /** The problem, the solution and the result, one line each. */
  brief: readonly ProjectBriefItem[];
  /** Marks it with the brand colour: the project to look at first. */
  featured?: boolean;
  /** The text of the badge of a featured project. */
  featuredLabel?: string;
  /** The level of the title in the outline of the page. */
  headingLevel?: HeadingLevel;
  /** The address of the case study. */
  href: string;
  /** A picture of the result. */
  image?: Pick<FigureProps, 'alt' | 'src'>;
  /** The place of the project in the list, from 1. */
  index: number;
  /** The text of the link to the case study; it names the project. */
  linkLabel: string;
  /** What it was made with, in one line. */
  stack: string;
  /** How the project is today, such as "Live". */
  status: string;
  /** The name of the project. */
  title: string;
  /** Takes two columns of a grid from 1280 px, with the image beside the text. */
  wide?: boolean;
}

/** A piece of work: the problem, what was done and the way to its case study. */
export function ProjectCard({
  brief,
  className,
  featured = false,
  featuredLabel,
  headingLevel = 2,
  href,
  image,
  index,
  linkLabel,
  stack,
  status,
  title,
  wide = false,
  ...props
}: ProjectCardProps) {
  return (
    <Card
      data-project-card={featured ? 'featured' : ''}
      bodyClassName={cn(
        'gap-6 p-7 sm:p-8',
        wide && 'xl:justify-center xl:gap-2 xl:border-s xl:border-border xl:px-7 xl:py-4',
      )}
      className={cn(
        'relative',
        !image && 'flex flex-col gap-6 p-7 sm:p-8',
        featured &&
          'border-accent bg-accent-subtle shadow-[inset_0_3px_0_var(--w-color-accent),0_0_0_1px_var(--w-color-accent)]',
        wide && 'xl:col-span-2 xl:flex-row',
        className,
      )}
      media={image && <Figure {...image} className="[&>[data-figure-frame]]:border-0" ratio="og" />}
      mediaClassName={wide ? 'xl:shrink-0 xl:basis-[56%] xl:self-center xl:border-b-0' : undefined}
      {...props}
    >
      {featured && featuredLabel && (
        <Badge className="absolute end-3 top-3 z-10">{featuredLabel}</Badge>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <IndexNumber value={index} />
        <StatusDot>{status}</StatusDot>
      </div>
      <Heading level={headingLevel} variant="heading-xl">
        {title}
      </Heading>
      <ProjectBrief compact items={brief} />
      <Text variant="caption" tone="secondary">
        {stack}
      </Text>
      <Button asChild className="mt-auto self-start" variant="ghost">
        <a href={href}>{linkLabel}</a>
      </Button>
    </Card>
  );
}
