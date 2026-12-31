'use client';

import { type LucideIcon, Menu, User, X } from 'lucide-react';
import { type ComponentProps, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { Button } from '@/components/atoms/button';
import { IconButton } from '@/components/atoms/icon-button';
import { LanguageToggle, type LanguageToggleProps } from '@/components/atoms/language-toggle';
import { ThemeToggle, type Theme } from '@/components/atoms/theme-toggle';
import { NavLink } from '@/components/atoms/nav-link';
import { navLinkBarClasses } from '@/components/atoms/nav-link/nav-link';
import {
  DropdownMenu,
  type DropdownMenuIdentity,
  type DropdownMenuItem,
} from '@/components/molecules/dropdown-menu/dropdown-menu';
import { cn } from '@/lib/cn';

export interface NavbarLink {
  /** Whether it is the page in view. */
  current?: boolean;
  /** Whether it opens another site. */
  external?: boolean;
  /** The address. */
  href: string;
  /** One or two words. */
  label: string;
}

export interface NavbarGroup {
  /** The pages of its menu. */
  items: Pick<NavbarLink, 'href' | 'label'>[];
  /** The text of the button that opens it. */
  label: string;
}

/**
 * Signed-in account menu in place of the CTA: a `user` icon button named with the account label
 * opens its actions (profile, sign out). Put the exit action last with `danger`. Items are text
 * only. With `identity` the trigger shows the person (avatar, name, role) instead.
 */
export interface NavbarAccount {
  /** The person, shown in place of the icon. */
  identity?: DropdownMenuIdentity;
  /** What the menu offers. */
  items: Omit<DropdownMenuItem, 'icon'>[];
  /** Names the button. */
  label: string;
}

export interface NavbarProps extends Omit<ComponentProps<'header'>, 'children'> {
  /** The menu of the person signed in; it takes the place of `cta`. */
  account?: NavbarAccount;
  /** The logo, with its link to the home. */
  brand: ReactNode;
  /** Names the button that closes the menu. */
  closeLabel: string;
  /** The main action for visitors. */
  cta?: { href: string; icon: LucideIcon; label: string };
  /** Starts with the menu open, in a narrow bar. */
  defaultOpen?: boolean;
  /** Names the navigation for screen readers. */
  label: string;
  /** The button that changes the language. */
  language: LanguageToggleProps;
  /** The pages, or groups of pages, in order. */
  links: (NavbarGroup | NavbarLink)[];
  /** Names the button that opens the menu. */
  openLabel: string;
  /** A ModuleSearch, in view at every width. */
  search?: ReactNode;
  /** The state of the app after the search, usually an IconButton in a Tooltip. */
  status?: ReactNode;
  /** The button that changes the theme. */
  theme: { label: string; onChange: (theme: Theme) => void; value: Theme };
}

/** Drops an icon a JavaScript caller passes anyway: navbar menus are text only. */
function withoutIcon(item: Omit<DropdownMenuItem, 'icon'>): DropdownMenuItem {
  return Object.fromEntries(
    Object.entries(item).filter(([key]) => key !== 'icon'),
  ) as DropdownMenuItem;
}

/** Responsive site navigation. Routes belong to the consuming product. */
export function Navbar({
  brand,
  links,
  label,
  openLabel,
  closeLabel,
  cta,
  account,
  search,
  status,
  language,
  theme,
  defaultOpen = false,
  className,
  ...props
}: NavbarProps) {
  const [open, setOpen] = useState(defaultOpen);
  const menuId = useId();
  const tools = Boolean(status || search);
  const toggleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        setOpen(false);
        toggleRef.current?.querySelector('button')?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const action = (mobile: boolean) =>
    account ? (
      <DropdownMenu
        align="end"
        icon={User}
        iconOnly
        identity={account.identity}
        items={account.items.map((item) => ({
          ...withoutIcon(item),
          onSelect: mobile
            ? () => {
                setOpen(false);
                item.onSelect?.();
              }
            : item.onSelect,
        }))}
        label={account.label}
        size="sm"
      />
    ) : cta ? (
      <Button asChild icon={cta.icon} size="sm" onClick={mobile ? () => setOpen(false) : undefined}>
        <a href={cta.href}>{cta.label}</a>
      </Button>
    ) : null;

  return (
    <header
      {...props}
      className={cn('@container relative border-b border-border bg-canvas text-fg', className)}
    >
      <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-(--w-gap-lg) px-(--w-inset-lg)">
        {brand}
        <nav
          aria-label={label}
          className={cn(
            'transition-[opacity,translate,visibility] duration-(--w-duration-base) ease-(--w-easing-enter) motion-reduce:transition-none',
            // Under 900 px it is a panel under the bar, and its menus open in place.
            '@max-[900px]:absolute @max-[900px]:start-0 @max-[900px]:top-full @max-[900px]:z-(--w-z-index-overlay) @max-[900px]:max-h-[calc(100dvh-4.5rem)] @max-[900px]:w-[100cqi] @max-[900px]:overflow-y-auto @max-[900px]:overscroll-contain @max-[900px]:border-b @max-[900px]:border-border @max-[900px]:bg-canvas @max-[900px]:p-(--w-inset-lg)',
            '@max-[900px]:[&_[data-menu]]:flex @max-[900px]:[&_[data-menu]]:w-full @max-[900px]:[&_[data-menu]]:flex-col @max-[900px]:[&_[data-menu]]:items-start @max-[900px]:[&_[data-menu-list]]:static @max-[900px]:[&_[data-menu-list]]:w-full @max-[900px]:[&_[data-menu-list]]:min-w-0 @max-[900px]:[&_[data-menu-list]:not([data-open])]:hidden',
            '@min-[900px]:ms-auto @min-[900px]:flex @min-[900px]:items-center',
            !open &&
              '@max-[900px]:pointer-events-none @max-[900px]:invisible @max-[900px]:-translate-y-(--w-offset-xs) @max-[900px]:opacity-0',
          )}
          id={menuId}
          data-open={open}
        >
          <ul className="m-0 flex list-none flex-col items-start gap-(--w-gap-3xs) p-0 @min-[900px]:flex-row @min-[900px]:items-center @min-[900px]:gap-(--w-gap-lg)">
            {links.map((link) => (
              <li key={'href' in link ? link.href : link.label} className="@max-[900px]:w-full">
                {'items' in link ? (
                  <DropdownMenu
                    label={link.label}
                    triggerClassName={cn(
                      navLinkBarClasses,
                      'h-auto min-h-touch bg-transparent p-0 not-data-inactive:hover:bg-transparent',
                    )}
                    items={link.items.map((item) => ({
                      href: item.href,
                      label: item.label,
                      onSelect: () => setOpen(false),
                    }))}
                  />
                ) : (
                  <NavLink
                    href={link.href}
                    current={link.current}
                    external={link.external}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-(--w-gap-lg) flex flex-wrap items-center gap-(--w-gap-xs) @min-[900px]:hidden">
            <LanguageToggle {...language} />
            <ThemeToggle theme={theme.value} label={theme.label} onThemeChange={theme.onChange} />
            {action(true)}
          </div>
        </nav>
        {tools && (
          <div
            data-navbar-tools=""
            className="ms-auto flex items-center gap-(--w-gap-xs) @min-[900px]:ms-0 @min-[900px]:me-[calc(var(--w-gap-xs)-var(--w-gap-lg))]"
          >
            {search}
            {status}
          </div>
        )}
        <span
          ref={toggleRef}
          className={cn('inline-flex @min-[900px]:hidden', !tools && 'ms-auto')}
        >
          <IconButton
            icon={open ? X : Menu}
            aria-label={open ? closeLabel : openLabel}
            variant="secondary"
            aria-controls={menuId}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          />
        </span>
        <div className="hidden items-center gap-(--w-gap-xs) @min-[900px]:flex">
          <LanguageToggle {...language} />
          <ThemeToggle theme={theme.value} label={theme.label} onThemeChange={theme.onChange} />
          {action(false)}
        </div>
      </div>
    </header>
  );
}
