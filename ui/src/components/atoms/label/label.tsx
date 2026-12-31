import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface LabelProps extends ComponentProps<'label'> {
  /** The name of the field. */
  children: ReactNode;
  /** Softens the label together with its unavailable field; it still reads at 4.5:1. */
  disabled?: boolean;
  /** The `id` of the field it names. */
  htmlFor?: string;
  /** The word after the label of an optional field (Optional), in the product's language. */
  optionalText?: string;
  /**
   * Adds a red asterisk after the text. It is hidden from assistive technology: the control's own
   * `required` attribute is what a screen reader announces.
   */
  required?: boolean;
}

export function Label({
  children,
  className,
  disabled = false,
  optionalText,
  required = false,
  ...props
}: LabelProps) {
  return (
    <label
      className={cn(
        'inline-flex items-baseline gap-1 font-display text-label-sm text-fg uppercase',
        disabled && 'cursor-not-allowed text-fg-muted',
        className,
      )}
      {...props}
    >
      {children}
      {required && (
        <span
          aria-hidden="true"
          className="text-[length:1.25em] font-(weight:--w-weight-mark) text-danger"
        >
          *
        </span>
      )}
      {optionalText && !required && (
        <>
          {' '}
          <span className="font-body font-(weight:--w-font-caption-sm-weight) tracking-normal text-fg-muted normal-case">
            ({optionalText})
          </span>
        </>
      )}
    </label>
  );
}
