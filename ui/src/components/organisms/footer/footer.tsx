import type { ComponentProps, ReactNode } from 'react';
import { Heading } from '@/components/atoms/heading/heading';
import { Link } from '@/components/atoms/link/link';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface FooterLink {
  /** Whether it is the page in view. */
  current?: boolean;
  /** Opens another site in a new tab and says so, such as "(opens in a new tab)". */
  externalLabel?: string;
  /** The address. */
  href: string;
  /** The name of the page. */
  label: string;
}

export interface FooterGroup {
  /** The pages, in order. */
  links: readonly FooterLink[];
  /** Names the group. */
  title: string;
}

export interface FooterProps extends Omit<ComponentProps<'footer'>, 'children'> {
  /** The rights and the legal pages, at the end. */
  bottom?: ReactNode;
  /** The logo. */
  brand: ReactNode;
  /** What the company does, in one or two sentences. */
  description?: ReactNode;
  /** One thing to highlight, between two lines. */
  feature?: ReactNode;
  /** The pages of the site, in groups. */
  groups?: readonly FooterGroup[];
  /** A Newsletter, under the logo. */
  newsletter?: ReactNode;
  /** The networks, usually a SocialLinks. */
  social?: ReactNode;
  /** The look of each brand: `lumina` for the company and `wavival` for the personal one. */
  variant?: 'lumina' | 'wavival';
  /** The name in large letters behind the end, only as decoration. */
  wordmark?: string;
}

/** The end of every page of a site: who, where to go and the legal text. */
export function Footer({
  bottom,
  brand,
  className,
  description,
  feature,
  groups = [],
  newsletter,
  social,
  variant = 'lumina',
  wordmark,
  ...props
}: FooterProps) {
  const wavival = variant === 'wavival';
  return (
    <footer
      data-footer={variant}
      className={cn('@container border-t border-border bg-canvas text-fg', className)}
      {...props}
    >
      <div
        className={cn(
          'mx-auto max-w-7xl px-(--w-inset-lg) pb-(--w-inset-3xl)',
          wavival ? 'pt-18' : 'pt-(--w-inset-6xl)',
        )}
      >
        <div className="grid gap-(--w-gap-3xl) @3xl:flex @3xl:justify-between">
          <div
            className={cn(
              'grid max-w-sm min-w-0 content-start gap-(--w-gap-lg)',
              wavival ? '@3xl:flex-[1_1_280px]' : '@3xl:flex-[0_1_320px]',
            )}
          >
            <div>{brand}</div>
            {description && (
              <Text asChild variant="caption">
                <div>{description}</div>
              </Text>
            )}
            {social && <div>{social}</div>}
            {newsletter && <div className="mt-(--w-gap-xs)">{newsletter}</div>}
          </div>
          {groups.length > 0 && (
            <div
              className={cn(
                'grid grid-cols-2 @3xl:flex @3xl:flex-wrap',
                wavival ? 'gap-x-(--w-gap-7xl) gap-y-(--w-gap-5xl)' : 'gap-(--w-gap-3xl)',
              )}
            >
              {groups.map((group) => (
                <nav
                  key={group.title}
                  aria-label={group.title}
                  className={cn('min-w-0', wavival && '@3xl:min-w-40')}
                >
                  <Heading level={2} variant="label-sm" className="mb-(--w-gap-lg)">
                    {group.title}
                  </Heading>
                  <ul
                    className={cn(
                      'm-0 grid list-none p-0',
                      wavival ? 'gap-(--w-gap-md)' : 'gap-(--w-gap-xs)',
                    )}
                  >
                    {group.links.map(({ current, externalLabel, href, label }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          tone="muted"
                          aria-current={current ? 'page' : undefined}
                          className="text-body-sm aria-[current=page]:text-link"
                          externalLabel={externalLabel}
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          )}
        </div>
        {feature && (
          <div className="mt-(--w-gap-6xl) flex flex-wrap items-center justify-between gap-x-(--w-gap-3xl) gap-y-(--w-gap-lg) border-y border-border py-(--w-inset-2xl)">
            {feature}
          </div>
        )}
        {wordmark && (
          <svg
            aria-hidden="true"
            className="mt-(--w-gap-4xl) block h-auto w-full [mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)] opacity-55"
            viewBox="0 0 1000 150"
            preserveAspectRatio="none"
          >
            <text
              className="fill-none stroke-(--w-color-border-strong) stroke-1 text-[178px] font-extrabold tracking-[-0.04em] [font-family:var(--w-typeface-brand)] [vector-effect:non-scaling-stroke]"
              x="2"
              y="132"
              textLength="996"
              lengthAdjust="spacingAndGlyphs"
            >
              {wordmark}
            </text>
          </svg>
        )}
        {bottom && (
          <Text
            asChild
            variant="caption-sm"
            tone="secondary"
            className={
              wavival
                ? 'mt-(--w-gap-3xl) flex flex-col items-center gap-(--w-gap-3xs) text-center'
                : 'mt-(--w-gap-5xl) flex flex-wrap items-center justify-between gap-(--w-gap-lg) border-t border-border pt-(--w-inset-lg)'
            }
          >
            <div>{bottom}</div>
          </Text>
        )}
      </div>
    </footer>
  );
}
