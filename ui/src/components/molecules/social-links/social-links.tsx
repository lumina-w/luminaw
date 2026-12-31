import type { ComponentProps } from 'react';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { Tooltip } from '@/components/atoms/tooltip/tooltip';
import type { Glyph } from '@/lib/glyph';

export interface SocialLink {
  /** The address of the profile. */
  href: string;
  /** The logo of the network, such as `logo-github`. */
  icon: Glyph;
  /** The name of the network, read and shown in the tooltip. */
  label: string;
}

export interface SocialLinksProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /** The name of the landmark, such as "Lúmina W on social networks". */
  label: string;
  /** The profiles, the most active first. */
  links: readonly SocialLink[];
}

/** The profiles of a brand or a person on social networks. */
export function SocialLinks({ className, label, links, ...props }: SocialLinksProps) {
  return (
    <nav aria-label={label} className={className} {...props}>
      <ul className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
        {links.map((link) => (
          <li key={link.href}>
            <Tooltip content={link.label} describeChild={false}>
              <IconButton asChild icon={link.icon} variant="secondary">
                <a href={link.href}>{link.label}</a>
              </IconButton>
            </Tooltip>
          </li>
        ))}
      </ul>
    </nav>
  );
}
