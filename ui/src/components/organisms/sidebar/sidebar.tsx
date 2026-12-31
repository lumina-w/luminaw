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

  // Expanded, each group folds in place and only one stays open; the rail shows every icon.
  function wrap(group: SidebarGroup, list: ReactNode) {
    if (collapsed) return list;
    return (
      <Disclosure
        className="w-sidebar__disclosure"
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
      <li key={entry.href}>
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
    <aside {...props} className={cn('w-sidebar', collapsed && 'w-sidebar--collapsed', className)}>
      <div className="w-sidebar__top">
        <nav aria-label={label}>
          <div className={cn('w-sidebar__brand', collapsed && 'w-sidebar__brand--collapsed')}>
            <span className="w-sidebar__brand-content">{brand}</span>
            <IconButton
              className="w-sidebar__collapse"
              icon={collapsed ? 'arrow-right' : 'arrow-left'}
              aria-label={collapsed ? expandLabel : collapseLabel}
              variant="secondary"
              onClick={() => setCollapsed(!collapsed)}
            />
          </div>
          {home && (
            <section className="w-sidebar__group w-sidebar__home">
              <ul>{item(home)}</ul>
            </section>
          )}
          {visible.map((group) => (
            <section className="w-sidebar__group" key={group.label}>
              {wrap(group, <ul>{group.items.map(item)}</ul>)}
            </section>
          ))}
        </nav>
      </div>
      {footer && <div className="w-sidebar__footer">{footer}</div>}
    </aside>
  );
}
