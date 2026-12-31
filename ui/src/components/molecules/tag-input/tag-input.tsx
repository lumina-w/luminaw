'use client';

import { X } from 'lucide-react';
import { type ComponentProps, type KeyboardEvent, useId, useState } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';
import { describedBy } from '@/lib/disabled';

export interface TagInputProps extends Omit<
  ComponentProps<'input'>,
  | 'defaultValue'
  | 'disabled'
  | 'list'
  | 'max'
  | 'onBlur'
  | 'onChange'
  | 'onKeyDown'
  | 'readOnly'
  | 'type'
  | 'value'
> {
  /** Whether a tag is wrong; the text that explains it belongs to the field. */
  invalid?: boolean;
  /** What to say when no more tags fit, such as "Three at most". */
  limitText?: string;
  /** How many tags fit; then the field only lets the person take one out. */
  max?: number;
  /** Called with the whole list when the person adds a tag or takes one out. */
  onValueChange: (value: string[]) => void;
  /** The name of the button that takes a tag out, such as "Remove finance". */
  removeLabel: (tag: string) => string;
  /** Tags to offer while the person types. */
  suggestions?: readonly string[];
  /** The tags, in order. */
  value: readonly string[];
}

const same = (one: string, other: string) => one.toLocaleLowerCase() === other.toLocaleLowerCase();

/** A field that turns what a person types into tags. A tag that is already there is not repeated. */
export function TagInput({
  'aria-describedby': ownDescription,
  className,
  id,
  invalid = false,
  limitText,
  max,
  onValueChange,
  placeholder,
  removeLabel,
  suggestions = [],
  value,
  ...props
}: TagInputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const listId = `${inputId}-suggestions`;
  const limitId = `${inputId}-limit`;
  const [draft, setDraft] = useState('');
  const full = max !== undefined && value.length >= max;
  const offered = suggestions.filter((suggestion) => !value.some((tag) => same(tag, suggestion)));

  const add = () => {
    const tag = draft.trim();
    if (tag !== '' && !value.some((existing) => same(existing, tag)))
      onValueChange([...value, tag]);
    setDraft('');
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // Enter and the comma also accept a suggestion of the keyboard, which adds nothing.
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      add();
    } else if (event.key === 'Backspace' && draft === '' && value.length > 0) {
      onValueChange(value.slice(0, -1));
    }
  };

  return (
    <div data-tag-input={invalid ? 'invalid' : ''} className={cn('grid min-w-0 gap-1', className)}>
      <ul
        className={cn(
          'm-0 box-border flex min-h-(--w-size-input) list-none flex-wrap items-center gap-1.5 rounded-control border border-border-strong bg-(--w-color-bg-input) px-3 py-1.5 transition-[border-color] duration-(--w-duration-base) ease-standard focus-within:border-link has-[input:focus-visible]:outline-(length:--w-focus-ring-width) has-[input:focus-visible]:outline-offset-(--w-focus-ring-offset) has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-solid',
          invalid && 'border-danger focus-within:border-danger',
        )}
      >
        {value.map((tag) => (
          <li
            key={tag}
            className="inline-flex max-w-full min-w-0 items-center gap-1 rounded-control bg-accent-subtle py-1 ps-2.5 pe-1 text-chip wrap-anywhere text-fg"
          >
            {tag}
            <button
              type="button"
              aria-label={removeLabel(tag)}
              className="inline-grid size-6 flex-none cursor-pointer place-items-center rounded-(--w-radius-round) border-0 bg-transparent p-0 text-fg-muted hover:text-danger"
              onClick={() => onValueChange(value.filter((existing) => existing !== tag))}
            >
              <Icon icon={X} size="sm" />
            </button>
          </li>
        ))}
        <li className="min-w-0 flex-[1_1_var(--w-size-tag-field)]">
          <input
            {...props}
            id={inputId}
            type="text"
            aria-describedby={describedBy(ownDescription, full && limitText ? limitId : undefined)}
            aria-invalid={invalid || undefined}
            className="w-full min-w-0 border-0 bg-transparent px-0 py-1 font-body text-(length:--w-font-body-md-size) text-fg outline-none placeholder:text-fg-muted placeholder:opacity-100"
            list={offered.length > 0 ? listId : undefined}
            onBlur={add}
            onChange={(event) => setDraft(event.target.value.replace(',', ''))}
            onKeyDown={onKeyDown}
            placeholder={full ? undefined : placeholder}
            readOnly={full}
            value={draft}
          />
        </li>
      </ul>
      {offered.length > 0 && (
        <datalist id={listId}>
          {offered.map((suggestion) => (
            <option key={suggestion} value={suggestion} />
          ))}
        </datalist>
      )}
      {full && limitText && (
        <Text id={limitId} variant="caption" tone="secondary">
          {limitText}
        </Text>
      )}
    </div>
  );
}
