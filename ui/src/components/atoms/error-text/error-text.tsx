import { CircleAlert } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { cn } from '@/lib/cn';

export interface ErrorTextProps extends ComponentProps<'p'> {
  /** What is wrong and how to fix it, in one sentence. */
  children: ReactNode;
  /** Linked by the `aria-describedby` of the control. */
  id: string;
}

export function ErrorText({ children, className, ...props }: ErrorTextProps) {
  return (
    <p
      className={cn(
        'm-0 flex items-start gap-1.5 font-body text-caption-sm text-danger',
        className,
      )}
      {...props}
      role="alert"
    >
      <span className="inline-flex h-lh flex-none items-center">
        <Icon icon={CircleAlert} size="sm" />
      </span>
      <span>{children}</span>
    </p>
  );
}
