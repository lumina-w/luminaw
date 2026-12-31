import { LoaderCircle } from 'lucide-react';
import type { HTMLAttributes, Ref } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { VisuallyHidden } from '@/components/atoms/visually-hidden/visually-hidden';
import { cn } from '@/lib/cn';

export type SpinnerSize = 'sm' | 'md';

export interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Extra classes for layout on the wrapping `span`; never to set the size or the colour. */
  className?: string;
  /**
   * What is loading, announced as a `status` when the spinner stands alone. Omit it inside a control
   * that already says it is busy (`aria-busy`).
   */
  label?: string;
  /** The wrapping `span`. */
  ref?: Ref<HTMLSpanElement>;
  /** The ring size: `sm` (16 px) inside a control, `md` (20 px) alone in a region. */
  size?: SpinnerSize;
}

export function Spinner({ className, label, size = 'md', ...props }: SpinnerProps) {
  return (
    <span
      {...props}
      className={cn('inline-flex shrink-0', className)}
      role={label ? 'status' : undefined}
    >
      <Icon icon={LoaderCircle} size={size} className="w-spin" />
      {label && <VisuallyHidden>{label}</VisuallyHidden>}
    </span>
  );
}
