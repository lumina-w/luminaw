import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ModulePageProps extends ComponentProps<'div'> {
  /** The sections of the module, usually in Tabs. */
  children: ReactNode;
  /** Links under the module: help or related modules. */
  footer?: ReactNode;
  /** The title and the actions, usually a PageHeader. */
  header?: ReactNode;
  /** Messages about the module: something late or waiting. */
  notices?: ReactNode;
}

/** One module of an app; only its sections are required. */
export function ModulePage({
  children,
  className,
  footer,
  header,
  notices,
  ...props
}: ModulePageProps) {
  return (
    <div className={cn('grid min-w-0 grid-cols-1 gap-(--w-gap-2xl)', className)} {...props}>
      {header}
      {notices && (
        <div data-part="notices" className="grid gap-(--w-gap-md)">
          {notices}
        </div>
      )}
      <div data-part="body" className="min-w-0">
        {children}
      </div>
      {footer && (
        <div data-part="footer" className="grid gap-(--w-gap-md)">
          {footer}
        </div>
      )}
    </div>
  );
}
