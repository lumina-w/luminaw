import type { ComponentProps } from 'react';
import { Card } from '@/components/molecules/card/card';
import { Stat, type StatProps } from '@/components/molecules/stat/stat';
import { cn } from '@/lib/cn';

export interface StatGridItem extends StatProps {
  /** A stable key; its position by default. */
  id?: string;
}

export interface StatGridProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Puts each figure in a card; turn it off inside a header or another card. */
  framed?: boolean;
  /** The figures, in the order shown. */
  items: readonly StatGridItem[];
  /** Names the group for screen readers ("This month"). */
  label?: string;
}

/** Figures in equal columns, as many as fit with 12 rem each, so any number of KPIs fills the row. */
export function StatGrid({ className, framed = true, items, label, ...props }: StatGridProps) {
  return (
    <div
      role={label ? 'group' : undefined}
      aria-label={label}
      className={cn(
        'grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-(--w-gap-lg)',
        className,
      )}
      {...props}
    >
      {items.map(({ id, ...stat }, index) =>
        framed ? (
          <Card key={id ?? index} asChild>
            <div>
              <Stat {...stat} />
            </div>
          </Card>
        ) : (
          <Stat key={id ?? index} {...stat} />
        ),
      )}
    </div>
  );
}
