import { ChevronRight } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { Link } from '@/components/atoms/link/link';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface BreadcrumbItem {
  /** The address of the step; left out on the last one, the page itself. */
  href?: string;
  /** The name of the page, as its title says it. */
  label: string;
}

export interface BreadcrumbsProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /** The path, from the home page to the current one. */
  items: BreadcrumbItem[];
  /** The name of the landmark; translate it with the page. */
  label?: string;
}

/** The path from the home page to the current one, above its title. */
export function Breadcrumbs({
  className,
  items,
  label = 'Breadcrumb',
  ...props
}: BreadcrumbsProps) {
  return (
    <nav aria-label={label} className={cn('min-w-0', className)} {...props}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-x-1 gap-y-0.5 p-0">
        {items.map((item, index) => {
          const current = index === items.length - 1 ? ('page' as const) : undefined;
          return (
            <Text asChild key={`${index}-${item.label}`} variant="body-sm">
              <li className="inline-flex min-w-0 items-center gap-1">
                {index > 0 && (
                  <Icon
                    icon={ChevronRight}
                    size="sm"
                    tone="secondary"
                    className="shrink-0 rtl:-scale-x-100"
                  />
                )}
                {item.href && !current ? (
                  <Link href={item.href} tone="muted">
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={current}
                    className={cn('min-w-0 break-words', current ? 'text-link' : 'text-fg-muted')}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            </Text>
          );
        })}
      </ol>
    </nav>
  );
}
