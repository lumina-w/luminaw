'use client';

import { Send } from 'lucide-react';
import { type ComponentProps, type KeyboardEvent, useRef, useState } from 'react';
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
    /**
     * Called with the text, with no spaces around it; the field then empties. When it returns a
     * promise the field waits for it, and keeps the text if it fails or resolves to `false`.
     */
    onSend: (text: string) => void | Promise<boolean | void>;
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
  const waiting = useRef(false);
  const message = text.trim();

  const send = async () => {
    if (message === '' || disabled || loading || waiting.current) return;
    const result = onSend(message);
    if (!(result instanceof Promise)) {
      setText('');
      return;
    }
    waiting.current = true;
    try {
      // What the person wrote meanwhile stays.
      if ((await result) !== false) setText((current) => (current === text ? '' : current));
    } catch {
      // The product says what went wrong; the text stays to try again.
    } finally {
      waiting.current = false;
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter also accepts a suggestion of the keyboard, which must not send.
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    void send();
  };

  return (
    <form
      data-composer=""
      className={cn('flex items-end gap-2', className)}
      onSubmit={(event) => {
        event.preventDefault();
        void send();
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
