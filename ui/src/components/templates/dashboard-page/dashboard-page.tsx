import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface DashboardPageProps extends ComponentProps<'div'> {
  /** The panels, usually SectionCards, in order. */
  children?: ReactNode;
  /** Whether the panels go in one or in two columns when there is room. */
  columns?: 1 | 2;
  /** The title, usually a PageHeader. */
  header?: ReactNode;
  /** The main figures, usually a StatGrid. */
  stats?: ReactNode;
}

/** The first page of an app: figures and panels; every part is optional. */
export function DashboardPage({
  children,
  className,
  columns = 2,
  header,
  stats,
  ...props
}: DashboardPageProps) {
  return (
    <div
      className={cn('@container grid min-w-0 grid-cols-1 gap-(--w-gap-2xl)', className)}
      {...props}
    >
      {header}
      {stats && <div data-part="stats">{stats}</div>}
      {children && (
        <div
          data-part="panels"
          data-columns={columns}
          className={cn(
            'grid grid-cols-1 items-start gap-(--w-gap-lg)',
            columns === 2 && '@4xl:grid-cols-2',
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}
