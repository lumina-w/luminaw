'use client';

import { Search, X } from 'lucide-react';
import { type ChangeEvent, type ComponentProps, type KeyboardEvent, useRef, useState } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { Input } from '@/components/atoms/input/input';
import { Kbd } from '@/components/atoms/kbd/kbd';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';

export type SearchFieldProps = Omit<
  ComponentProps<'input'>,
  'defaultValue' | 'disabled' | 'type' | 'value'
> &
  DisabledState & {
    /** Classes for the box around the native input. */
    className?: string;
    /** The name of the button that empties the field. */
    clearLabel?: string;
    /** The first text when the field keeps its own. */
    defaultValue?: string;
    /** Shows the danger border and sets `aria-invalid`. Pair it with an ErrorText. */
    invalid?: boolean;
    /** Called when the button or Escape empties the field. */
    onClear?: () => void;
    /** Called when the person presses Enter, outside the composition of a character. */
    onSearch?: (value: string) => void;
    /** Called with the text on every change; wait before asking the server. */
    onValueChange?: (value: string) => void;
    /** The key that moves the focus here, such as "/", shown while the field is empty. */
    shortcut?: string;
    /** The text when the product owns it; pair it with `onValueChange`. */
    value?: string;
  };

/**
 * A text field that searches a list: a search icon, the key that opens it while it is empty, and a
 * button that empties it once there is text.
 */
export function SearchField({
  className,
  clearLabel = 'Clear search',
  defaultValue = '',
  onChange,
  onClear,
  onKeyDown,
  onSearch,
  onValueChange,
  ref,
  shortcut,
  value,
  ...props
}: SearchFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [own, setOwn] = useState(defaultValue);
  const text = value ?? own;
  const canClear = text !== '' && !props.disabled && !props.readOnly;

  const clear = () => {
    setOwn('');
    onValueChange?.('');
    onClear?.();
    inputRef.current?.focus();
  };

  return (
    <div className={cn('relative flex w-full', className)}>
      <Input
        enterKeyHint="search"
        {...props}
        ref={(node) => {
          inputRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        type="search"
        value={text}
        // The text starts after the icon, and the button of the browser gives way to this one.
        className="[&_input]:ps-10.5 [&_input::-webkit-search-cancel-button]:appearance-none [&_input::-webkit-search-decoration]:appearance-none"
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          setOwn(event.target.value);
          onChange?.(event);
          onValueChange?.(event.target.value);
        }}
        onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
          onKeyDown?.(event);
          if (event.defaultPrevented) return;
          if (event.key === 'Escape' && canClear) {
            event.preventDefault();
            clear();
          } else if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
            onSearch?.(text);
          }
        }}
        trailing={
          canClear ? (
            <IconButton
              aria-label={clearLabel}
              className="-me-1.5"
              icon={X}
              onClick={clear}
              variant="field"
            />
          ) : (
            shortcut &&
            text === '' && (
              <span aria-hidden="true" className="pointer-events-none inline-flex">
                <Kbd>{shortcut}</Kbd>
              </span>
            )
          )
        }
      />
      <span
        className={cn(
          'pointer-events-none absolute inset-y-0 start-3.5 flex items-center text-fg',
          props.disabled && 'opacity-(--w-opacity-disabled)',
        )}
      >
        <Icon icon={Search} />
      </span>
    </div>
  );
}
