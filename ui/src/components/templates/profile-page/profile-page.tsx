import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ProfilePageProps extends ComponentProps<'div'> {
  /** What goes beside the content, or after it when there is no room. */
  aside?: ReactNode;
  /** What the person or the company did: posts or projects. */
  children: ReactNode;
  /** The photo, the name and the figures, usually a PageHeader. */
  header: ReactNode;
}

/** The page of a person or of a company. */
export function ProfilePage({ aside, children, className, header, ...props }: ProfilePageProps) {
  return (
    <div
      className={cn('@container grid min-w-0 grid-cols-1 gap-(--w-gap-2xl)', className)}
      {...props}
    >
      {header}
      <div
        data-part="layout"
        className={cn(
          'grid grid-cols-1 gap-(--w-gap-2xl)',
          Boolean(aside) && '@4xl:grid-cols-[minmax(0,1fr)_var(--w-layout-rail)] @4xl:items-start',
        )}
      >
        <div data-part="content" className="grid min-w-0 grid-cols-1 gap-(--w-gap-2xl)">
          {children}
        </div>
        {aside && <aside className="min-w-0">{aside}</aside>}
      </div>
    </div>
  );
}
