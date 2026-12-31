'use client';

import { type ComponentProps, useEffect, useState } from 'react';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface TableOfContentsItem {
  /** The id of the heading in the page. */
  id: string;
  /** The text of the heading. */
  label: string;
  /** 2 for a section and 3 for a part of it, which goes further in. */
  level?: 2 | 3;
}

export interface TableOfContentsProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /** The section in view when the product knows it; without it the component follows the scroll. */
  activeId?: string;
  /** The headings, in the order of the page. */
  items: readonly TableOfContentsItem[];
  /** The title of the list, which also names it for screen readers. */
  label: string;
}

/** Links to the headings of a page; the one in view is marked as the person reads. */
export function TableOfContents({
  activeId,
  className,
  items,
  label,
  ...props
}: TableOfContentsProps) {
  const [seen, setSeen] = useState<string | undefined>(items[0]?.id);
  const current = activeId ?? seen;
  const ids = items.map((item) => item.id).join(' ');

  useEffect(() => {
    if (activeId !== undefined || typeof IntersectionObserver === 'undefined') return undefined;
    const headings = ids
      .split(' ')
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setSeen(visible[0].target.id);
      },
      { rootMargin: '0px 0px -70% 0px' },
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [activeId, ids]);

  return (
    <nav aria-label={label} className={cn('grid gap-(--w-gap-md)', className)} {...props}>
      <Text asChild variant="label-sm" tone="secondary">
        <div className="uppercase">{label}</div>
      </Text>
      <ol className="m-0 grid list-none border-s border-border p-0">
        {items.map((item) => (
          <li key={item.id}>
            <a
              aria-current={item.id === current ? 'location' : undefined}
              className={cn(
                '-ms-px block border-s-(length:--w-border-width-thick) border-transparent px-(--w-inset-md) py-(--w-inset-2xs) font-body text-body-sm text-fg-muted no-underline transition-colors duration-(--w-duration-base) ease-standard hover:text-fg aria-[current]:border-action aria-[current]:text-accent-text focus-visible:-outline-offset-2',
                item.level === 3 && 'ps-(--w-inset-2xl)',
              )}
              href={`#${item.id}`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
