'use client';

import { ExternalLink } from 'lucide-react';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';
import { InactiveTooltip, useInactive } from '@/lib/inactive';
import { externalRel } from '@/lib/link';

export type NavLinkVariant = 'bar' | 'pill';

export type NavLinkProps = ComponentProps<'a'> &
  DisabledState & {
    /** A short state after the label (Planned, Beta); it names a state, never an action. */
    badge?: ReactNode;
    /** The destination in one or two words, with an optional icon before them. */
    children: ReactNode;
    /** The page on display; sets `aria-current="page"` and the current look of the variant. */
    current?: boolean;
    /** Opens another site in a new tab and shows the external icon before the label. */
    external?: boolean;
    /** The destination. */
    href: string;
    /**
     * `bar` for site headers, with an underline that grows on hover and marks the current page;
     * `pill` for app navigation, with a tinted fill on the current page.
     */
    variant?: NavLinkVariant;
  };

/** Shared with the menu buttons that sit among the links of a site header. */
export const navLinkBarClasses =
  "relative font-display text-nav text-fg-muted uppercase no-underline transition-[color,background-color] duration-(--w-duration-base) ease-standard after:absolute after:inset-x-0 after:bottom-0 after:h-(--w-border-width-thick) after:origin-right after:scale-x-0 after:bg-accent after:transition-[scale] after:duration-(--w-duration-slow) after:ease-standard after:content-[''] motion-reduce:after:transition-none not-data-inactive:hover:text-link not-data-inactive:hover:after:origin-left not-data-inactive:hover:after:scale-x-100 forced-colors:after:bg-[Highlight] forced-colors:after:forced-color-adjust-none";

const variantClasses: Record<NavLinkVariant, string> = {
  bar: cn(
    navLinkBarClasses,
    'aria-[current=page]:text-fg aria-[current=page]:after:origin-left aria-[current=page]:after:scale-x-100',
  ),
  pill: 'relative rounded-(--w-radius-compact) px-2.5 py-1.5 font-body text-caption leading-[1.3] font-(weight:--w-weight-nav) text-fg-muted no-underline transition-[color,background-color] duration-(--w-duration-base) ease-standard not-data-inactive:hover:bg-subtle not-data-inactive:hover:text-fg aria-[current=page]:bg-accent-subtle aria-[current=page]:font-(weight:--w-weight-selected) aria-[current=page]:text-link forced-colors:aria-[current=page]:bg-[Highlight] forced-colors:aria-[current=page]:text-[HighlightText] forced-colors:aria-[current=page]:forced-color-adjust-none',
};

export function NavLink({
  badge,
  children,
  className,
  current = false,
  disabled = false,
  disabledReason,
  external = false,
  href,
  onClick,
  rel,
  target,
  variant = 'bar',
  ...props
}: NavLinkProps) {
  const state = useInactive(disabled && disabledReason, props['aria-describedby']);
  const finalTarget = external ? (target ?? '_blank') : target;
  return (
    <InactiveTooltip id={state.id} keep={Boolean(disabledReason)} reason={state.reason}>
      <a
        aria-current={current && !disabled ? 'page' : undefined}
        rel={disabled ? undefined : externalRel(finalTarget, rel)}
        target={disabled ? undefined : finalTarget}
        {...props}
        // A disabled link keeps its place and its focus, and goes nowhere.
        href={disabled ? undefined : href}
        role={disabled ? 'link' : props.role}
        tabIndex={disabled ? 0 : props.tabIndex}
        aria-describedby={state.describedBy}
        aria-disabled={disabled || undefined}
        data-inactive={disabled || undefined}
        data-nav-link={variant}
        className={cn(
          'inline-flex min-h-touch items-center gap-1.5',
          variantClasses[variant],
          disabled && 'cursor-not-allowed opacity-(--w-opacity-disabled)',
          className,
        )}
        onClick={disabled ? (event: MouseEvent) => event.preventDefault() : onClick}
      >
        {external && <Icon icon={ExternalLink} size="sm" />}
        <span data-nav-label="">{children}</span>
        {badge !== undefined && <span className="ms-auto inline-flex">{badge}</span>}
      </a>
    </InactiveTooltip>
  );
}
