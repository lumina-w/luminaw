import type { IconName } from '@/icons/icon-data';
import { cn } from '@/lib/cn';
import { IconButton } from '@/components/atoms/icon-button';
import { Tooltip } from '@/components/atoms/tooltip/tooltip';

export interface SocialLink {
  href: string;
  label: string;
  icon: IconName;
}
export interface SocialLinksProps {
  links: readonly SocialLink[];
  label: string;
  className?: string;
}

/** A labelled group of links to social profiles. */
export function SocialLinks({ links, label, className }: SocialLinksProps) {
  return (
    <nav aria-label={label} className={cn('w-social-links', className)}>
      <ul>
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
