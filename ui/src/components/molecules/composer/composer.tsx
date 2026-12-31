'use client';

import { Send } from 'lucide-react';
import { type ComponentProps, type KeyboardEvent, useState } from 'react';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { Textarea } from '@/components/atoms/textarea/textarea';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';

/** A message on its way says what it does. */
export type ComposerLoadingProps =
  | {
      /** Shows a spinner on the button and sends nothing more while a message is on its way. */
      loading?: false;
      /** What is running, such as "Sending", in the tooltip of the button. */
      loadingReason?: string;
    }
  | {
      /** Shows a spinner on the button and sends nothing more while a message is on its way. */
      loading: true;
      /** What is running, such as "Sending", in the tooltip of the button. */
      loadingReason: string;
    };

export type ComposerProps = Omit<ComponentProps<'form'>, 'children' | 'onSubmit'> &
  DisabledState &
  ComposerLoadingProps & {
    /** Why nothing can be sent while the field is empty, such as "Write a message first". */
    emptyReason: string;
    /** The name of the field, such as "Message". */
    label: string;
    /** Called with the text, with no spaces around it; the field then empties. */
    onSend: (text: string) => void;
    /** An example of what to write; it never takes the place of the label. */
    placeholder?: string;
    /** The name of the button, an icon with no text. */
    sendLabel: string;
  };

/** A field to write a message, with its send button. Enter sends and Shift with Enter breaks the line. */
export function Composer({
  className,
  disabled = false,
  disabledReason,
  emptyReason,
  label,
  loading = false,
  loadingReason,
  onSend,
  placeholder,
  sendLabel,
  ...props
}: ComposerProps) {
  const [text, setText] = useState('');
  const message = text.trim();

  const send = () => {
    if (message === '' || disabled || loading) return;
    onSend(message);
    setText('');
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter also accepts a suggestion of the keyboard, which must not send.
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    send();
  };

  return (
    <form
      data-composer=""
      className={cn('flex items-end gap-2', className)}
      onSubmit={(event) => {
        event.preventDefault();
        send();
      }}
      {...props}
    >
      <div className="min-w-0 flex-1">
        <Textarea
          aria-label={label}
          className="min-w-0"
          disabled={disabled}
          disabledReason={disabledReason ?? ''}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          rows={1}
          value={text}
        />
      </div>
      <IconButton
        type="submit"
        aria-label={sendLabel}
        disabled={disabled || message === ''}
        disabledReason={disabled ? (disabledReason ?? '') : emptyReason}
        icon={Send}
        loading={loading}
        loadingReason={loadingReason ?? ''}
        variant="secondary"
      />
    </form>
  );
}
