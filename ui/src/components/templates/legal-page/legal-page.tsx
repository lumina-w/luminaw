import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface LegalPageProps extends ComponentProps<'div'> {
  /** The text, usually a Prose. */
  children: ReactNode;
  /** Who to ask, or other documents. */
  footer?: ReactNode;
  /** The title and the date, usually a PageHeader. */
  header: ReactNode;
}

/** A long document, such as the terms or the privacy policy, in one column. */
export function LegalPage({ children, className, footer, header, ...props }: LegalPageProps) {
  return (
    <div className={cn('grid min-w-0 grid-cols-1 gap-(--w-gap-2xl)', className)} {...props}>
      {header}
      <div data-part="body" className="w-full max-w-(--w-layout-reading)">
        {children}
      </div>
      {footer && (
        <div data-part="footer" className="w-full max-w-(--w-layout-reading)">
          {footer}
        </div>
      )}
    </div>
  );
}
