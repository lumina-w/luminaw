'use client';

import { type ChangeEvent, type ComponentProps, useId, useRef } from 'react';
import { Button, type ButtonLoadingProps } from '@/components/atoms/button/button';
import { ErrorText } from '@/components/atoms/error-text/error-text';
import { HelperText } from '@/components/atoms/helper-text/helper-text';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';

export type FileUploadProps = Omit<ComponentProps<'div'>, 'children'> &
  DisabledState &
  ButtonLoadingProps & {
    /** The files it takes, as in a native file input: `image/*`, `.pdf`. */
    accept?: string;
    /** What is wrong with the chosen file; it takes the place of the helper. */
    error?: string;
    /** What the file can be: its formats and its size. */
    helper?: string;
    /** The text of the button, a verb and its object. */
    label: string;
    /** Takes several files at once. */
    multiple?: boolean;
    /** The name of the files in a form. */
    name?: string;
    /** Called with the files the person chose. */
    onFiles: (files: File[]) => void;
  };

/** A button that opens the picker of the device. The product uploads the files and checks them. */
export function FileUpload({
  accept,
  className,
  disabled = false,
  disabledReason,
  error,
  helper,
  label,
  loading = false,
  loadingReason,
  multiple,
  name,
  onFiles,
  ...props
}: FileUploadProps) {
  const messageId = useId();
  const input = useRef<HTMLInputElement>(null);
  const change = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? []);
    if (files.length > 0) onFiles(files);
  };
  const Message = error ? ErrorText : HelperText;
  return (
    <div data-file-upload="" className={cn('grid justify-items-start gap-2', className)} {...props}>
      <Button
        aria-describedby={error || helper ? messageId : undefined}
        disabled={disabled}
        disabledReason={disabledReason ?? ''}
        loading={loading}
        loadingReason={loadingReason ?? ''}
        onClick={() => input.current?.click()}
        variant="ghost"
      >
        {label}
      </Button>
      <input
        ref={input}
        type="file"
        accept={accept}
        // The button is the control; the native one only opens the picker of the device.
        aria-hidden="true"
        className="sr-only"
        multiple={multiple}
        name={name}
        onChange={change}
        tabIndex={-1}
      />
      {(error || helper) && <Message id={messageId}>{error ?? helper}</Message>}
    </div>
  );
}
