import type { ComponentProps, ReactNode } from 'react';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface RowProps extends ComponentProps<'div'> {
  /** Controls at the end of the row, such as a small Button. */
  actions?: ReactNode;
  /** The value of the fact. */
  children: ReactNode;
  /** The name of the fact. */
  label: ReactNode;
}

/** A named fact on its own line, with optional actions at its end. */
export function Row({ actions, children, className, label, ...props }: RowProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-4 border-b border-border py-4',
        className,
      )}
      {...props}
    >
      <div className="grid min-w-0 gap-2">
        <Text asChild tone="secondary">
          <div>{label}</div>
        </Text>
        <div>{children}</div>
      </div>
      {actions && <div>{actions}</div>}
    </div>
  );
}
