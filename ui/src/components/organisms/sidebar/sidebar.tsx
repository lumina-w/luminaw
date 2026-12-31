'use client';

import { useState, type HTMLAttributes, type ReactNode, type Ref } from 'react';
import { IconButton } from '@/components/atoms/icon-button';
import type { IconName } from '@/icons/icon-data';
import { Icon } from '@/components/atoms/icon/icon';
import { Disclosure } from '@/components/molecules/disclosure/disclosure';
import { NavLink } from '@/components/atoms/nav-link';
import { Tooltip } from '@/components/atoms/tooltip';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';
import { Badge } from '@/components/atoms/badge';
import { StatusBadge, type StatusTone } from '@/components/atoms/status-badge';

/**
 * `badge` names the item's state ("Planned"). A disabled item stays in the menu so the whole
 * structure is visible, says why in a tooltip and goes nowhere.
 */
export type SidebarItem = DisabledState & {
  href: string;
  label: string;
  current?: boolean;
  icon?: IconName;
  badge?: string;
  /** Colours the badge as a status ("3" replies waiting, `danger`); without it the badge is quiet. */
  badgeTone?: StatusTone;
};
export interface SidebarGroup {
  label: string;
  items: SidebarItem[];
}
export interface SidebarProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Accessible name of the navigation ("Main"). */
  label: string;
  /** Ungrouped entry above the groups (Home); mark it `current` while its page is open. */
  home?: SidebarItem;
  /** The folding groups of links; one stays open at a time and an empty one is not shown. */
  groups: SidebarGroup[];
  /** The product logo at the top. */
  brand?: ReactNode;
  /** What sits at the bottom, such as the account menu. */
  footer?: ReactNode;
  /** Name of the button that folds the sidebar into the rail. */
  collapseLabel: string;
  /** Name of the button that opens the rail again. */
  expandLabel: string;
  /** Extra classes for layout; never a colour or a size. */
  className?: string;
  /** The root element. */
  ref?: Ref<HTMLElement>;
}

const listClasses = 'm-0 grid list-none gap-(--w-gap-3xs) p-0';

function badgeOf({ badge, badgeTone }: SidebarItem) {
  if (!badge) return undefined;
  return badgeTone ? (
    <StatusBadge tone={badgeTone}>{badge}</StatusBadge>
  ) : (
    <Badge variant="subtle">{badge}</Badge>
  );
}

function state(item: SidebarItem): DisabledState {
  return item.disabled
    ? { disabled: true, disabledReason: item.disabledReason }
    : { disabled: false };
}

export function Sidebar({
  label,
  home,
  groups,
  brand,
  footer,
  collapseLabel,
  expandLabel,
  className,
  ...props
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const visible = groups.filter((group) => group.items.length > 0);
  const [openGroup, setOpenGroup] = useState<string | null>(visible[0]?.label ?? null);

  const inline = collapsed ? 'px-(--w-inset-xs)' : 'px-(--w-inset-lg)';

  // Expanded, each group folds in place and only one stays open; the rail shows every icon.
  function wrap(group: SidebarGroup, list: ReactNode) {
    if (collapsed) return list;
    return (
      <Disclosure
        className="border-0 [&_[role=region]>*>*]:pb-(--w-inset-xs) [&_h2>button]:min-h-touch [&_h2>button]:py-(--w-inset-3xs) [&_h2>button]:font-display [&_h2>button]:text-label-sm [&_h2>button]:text-fg-muted [&_h2>button]:uppercase"
        headingLevel={2}
        summary={group.label}
        open={openGroup === group.label}
        onOpenChange={(open) => setOpenGroup(open ? group.label : null)}
      >
        {list}
      </Disclosure>
    );
  }

  function item(entry: SidebarItem) {
    return (
      <li className="flex w-full" key={entry.href}>
        {collapsed ? (
          <Tooltip
            content={entry.disabled ? `${entry.label}: ${entry.disabledReason}` : entry.label}
            className="w-full"
            describeChild={entry.disabled === true}
            side="right"
          >
            {/* The rail's one tooltip carries the reason: NavLink's own reason
                bubble would stack a second one and push the icon off center. */}
            <NavLink
              {...(entry.disabled ? { disabled: true, disabledReason: '' } : { disabled: false })}
              href={entry.href}
              variant="pill"
              className="mx-auto w-full justify-center px-0 **:data-nav-label:inline-flex **:data-nav-label:size-(--w-size-icon-md) **:data-nav-label:items-center **:data-nav-label:justify-center **:data-nav-label:leading-none"
              current={entry.current}
              aria-label={entry.badge ? `${entry.label}, ${entry.badge}` : entry.label}
            >
              {entry.icon ? <Icon name={entry.icon} /> : entry.label}
            </NavLink>
          </Tooltip>
        ) : (
          <NavLink
            {...state(entry)}
            href={entry.href}
            variant="pill"
            // Icon and text share one line box, so the icon sits on the text's vertical center.
            className="w-full **:data-nav-label:inline-flex **:data-nav-label:min-w-0 **:data-nav-label:items-center **:data-nav-label:gap-(--w-gap-sm)"
            current={entry.current}
            badge={badgeOf(entry)}
          >
            {entry.icon && <Icon name={entry.icon} />}
            {entry.label}
          </NavLink>
        )}
      </li>
    );
  }

  return (
    <aside
      {...props}
      className={cn(
        'flex min-h-dvh max-w-full min-w-0 flex-col justify-between overflow-hidden bg-surface text-fg transition-[width] duration-(--w-duration-moderate) ease-standard motion-reduce:transition-none',
        collapsed ? 'w-18' : 'w-64',
        className,
      )}
    >
      <nav aria-label={label}>
        <div className={cn('relative box-border flex h-18 w-full items-center', inline)}>
          <span className={cn(collapsed && 'invisible')}>{brand}</span>
          <IconButton
            className={cn(
              'absolute top-1/2 -translate-y-1/2',
              collapsed ? 'left-1/2 -translate-x-1/2' : 'right-(--w-offset-lg)',
            )}
            icon={collapsed ? 'arrow-right' : 'arrow-left'}
            aria-label={collapsed ? expandLabel : collapseLabel}
            variant="secondary"
            onClick={() => setCollapsed(!collapsed)}
          />
        </div>
        {home && (
          <section className={cn(inline, collapsed && 'py-(--w-inset-lg)')}>
            <ul className={cn(listClasses, 'mt-(--w-gap-xs)')}>{item(home)}</ul>
          </section>
        )}
        {visible.map((group) => (
          <section className={cn(inline, collapsed && 'py-(--w-inset-lg)')} key={group.label}>
            {wrap(
              group,
              <ul className={cn(listClasses, collapsed && 'mt-(--w-gap-xs)')}>
                {group.items.map(item)}
              </ul>,
            )}
          </section>
        ))}
      </nav>
      {footer && <div className={cn('mt-auto py-(--w-inset-lg)', inline)}>{footer}</div>}
    </aside>
  );
}
