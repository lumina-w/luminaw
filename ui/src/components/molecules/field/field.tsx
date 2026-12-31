'use client';

import { type ComponentProps, type ReactNode, useId } from 'react';
import { ErrorText } from '@/components/atoms/error-text/error-text';
import { HelperText } from '@/components/atoms/helper-text/helper-text';
import { Label } from '@/components/atoms/label/label';
import { cn } from '@/lib/cn';

/** What the control takes so it is named and described by its field. */
export interface FieldControlProps {
  'aria-describedby'?: string;
  id: string;
  invalid?: boolean;
  placeholder?: string;
  required?: boolean;
}

export interface FieldProps extends Omit<ComponentProps<'div'>, 'children' | 'id'> {
  /** Draws the control with the props that link it to its label and its message. */
  children: (control: FieldControlProps) => ReactNode;
  /** What is wrong and how to fix it; it takes the place of the helper and marks the control. */
  error?: ReactNode;
  /** What the person needs before typing, in one sentence. */
  helper?: ReactNode;
  /** The id of the control; generated when left out. */
  id?: string;
  /** The visible name of the control. */
  label: ReactNode;
  /** The text that marks a field the person may skip, such as "Optional". */
  optionalText?: string;
  /** An example of the value, handed to the control; never a second label. */
  placeholder?: string;
  /** Marks the field with an asterisk and makes the control required. */
  required?: boolean;
}

/** A label, its control and one message under it, linked for assistive technology. */
export function Field({
  children,
  className,
  error,
  helper,
  id,
  label,
  optionalText,
  placeholder,
  required,
  ...props
}: FieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const messageId = `${controlId}-${error ? 'error' : 'helper'}`;
  return (
    <div data-form-field="" className={cn('grid gap-2', className)} {...props}>
      <Label htmlFor={controlId} optionalText={optionalText} required={required}>
        {label}
      </Label>
      {children({
        id: controlId,
        'aria-describedby': error || helper ? messageId : undefined,
        invalid: error ? true : undefined,
        required,
        placeholder,
      })}
      {error ? (
        <ErrorText id={messageId}>{error}</ErrorText>
      ) : (
        helper && <HelperText id={messageId}>{helper}</HelperText>
      )}
    </div>
  );
}
