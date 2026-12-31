import type { ComponentProps, ReactNode } from 'react';
import { Avatar } from '@/components/atoms/avatar/avatar';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { Card } from '@/components/molecules/card/card';
import { SocialLinks, type SocialLink } from '@/components/molecules/social-links/social-links';
import { cn } from '@/lib/cn';

export interface AuthorCardProps extends Omit<ComponentProps<'section'>, 'children'> {
  /** A button to follow or to write. */
  action?: ReactNode;
  /** Who the person is, in one or two sentences. */
  bio?: ReactNode;
  /** The role, such as "Backend developer". */
  headline?: ReactNode;
  /** The page of the person; it makes the name a link. */
  href?: string;
  /** A line over the name, such as "Written by". */
  label?: ReactNode;
  /** The profiles of the person. */
  links?: readonly SocialLink[];
  /** Names the profiles for screen readers; the name of the person by default. */
  linksLabel?: string;
  /** The name of the person. */
  name: string;
  /** The address of the photo; without it the avatar shows the initials. */
  src?: string;
}

/** Who wrote the article: photo, name, role, a short biography and profiles. */
export function AuthorCard({
  action,
  bio,
  className,
  headline,
  href,
  label,
  links,
  linksLabel,
  name,
  src,
  ...props
}: AuthorCardProps) {
  const hasLinks = links !== undefined && links.length > 0;
  return (
    <Card asChild>
      <section aria-label={name} className={cn('@container min-w-0', className)} {...props}>
        <div className="grid gap-(--w-gap-lg) @md:grid-cols-[auto_minmax(0,1fr)]">
          <span aria-hidden="true">
            <Avatar name={name} size="lg" src={src} />
          </span>
          <div className="grid min-w-0 gap-(--w-gap-xs)">
            {label && (
              <Text asChild variant="caption" tone="secondary">
                <div>{label}</div>
              </Text>
            )}
            <Heading level={2} variant="heading-sm">
              {href ? (
                <a className="text-inherit hover:text-link-hover" href={href}>
                  {name}
                </a>
              ) : (
                name
              )}
            </Heading>
            {headline && (
              <Text asChild variant="body-sm" tone="secondary">
                <div>{headline}</div>
              </Text>
            )}
            {bio && (
              <Text asChild>
                <div>{bio}</div>
              </Text>
            )}
            {(hasLinks || action) && (
              <div className="mt-(--w-gap-xs) flex flex-wrap items-center justify-between gap-(--w-gap-md)">
                {hasLinks && <SocialLinks links={links} label={linksLabel ?? name} />}
                {action}
              </div>
            )}
          </div>
        </div>
      </section>
    </Card>
  );
}
