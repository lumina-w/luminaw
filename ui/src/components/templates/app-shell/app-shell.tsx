import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * `mobile`: the header over the page. `desktop`: the side menu beside them. `responsive`: `mobile`
 * below 1024 px and `desktop` from there.
 */
export type AppShellLayout = 'desktop' | 'mobile' | 'responsive';

export interface AppShellProps extends ComponentProps<'div'> {
  /** The path to the page, usually Breadcrumbs. */
  breadcrumbs?: ReactNode;
  /** The page: a ModulePage, a DashboardPage or a ListDetailPage. */
  children: ReactNode;
  /** What goes under every page, in the column of the page. */
  footer?: ReactNode;
  /** The bar at the top, usually a Navbar; it stays in view. */
  header?: ReactNode;
  /** The look of one screen, or `responsive`, which follows the width of the window. */
  layout?: AppShellLayout;
  /** The id of the main part of the page, for a link that skips the bars. */
  mainId?: string;
  /** Messages over the page: no network, a new version. */
  notices?: ReactNode;
  /** The side menu, usually a Sidebar; below 1024 px the header takes its place. */
  sidebar?: ReactNode;
}

const sidebarClasses: Record<AppShellLayout, string> = {
  desktop: 'block',
  mobile: 'hidden',
  responsive: 'hidden lg:block',
};

const paddingClasses: Record<AppShellLayout, string> = {
  desktop: 'px-(--w-inset-3xl)',
  mobile: 'px-(--w-inset-lg)',
  responsive: 'px-(--w-inset-lg) md:px-(--w-inset-3xl)',
};

/** The frame of an app after signing in; only the page is required. */
export function AppShell({
  breadcrumbs,
  children,
  className,
  footer,
  header,
  layout = 'responsive',
  mainId = 'main',
  notices,
  sidebar,
  ...props
}: AppShellProps) {
  return (
    <div className={cn('flex min-h-dvh bg-canvas text-fg', className)} {...props}>
      {sidebar && (
        <div
          data-part="sidebar"
          className={cn(
            'sticky top-0 max-h-dvh shrink-0 self-start overflow-y-auto',
            sidebarClasses[layout],
          )}
        >
          {sidebar}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        {header && (
          <div data-part="header" className="sticky top-0 z-(--w-z-index-header)">
            {header}
          </div>
        )}
        <main
          id={mainId}
          tabIndex={-1}
          className={cn(
            'mx-auto grid w-full max-w-(--w-layout-container) flex-1 grid-cols-1 content-start gap-(--w-gap-lg) py-(--w-inset-2xl) outline-none',
            paddingClasses[layout],
          )}
        >
          {notices && (
            <div data-part="notices" className="empty:hidden">
              {notices}
            </div>
          )}
          {breadcrumbs && <div data-part="breadcrumbs">{breadcrumbs}</div>}
          {children}
        </main>
        {footer && <div data-part="footer">{footer}</div>}
      </div>
    </div>
  );
}
