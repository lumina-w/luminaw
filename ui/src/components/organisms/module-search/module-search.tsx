'use client';

import { Search } from 'lucide-react';
import {
  type ComponentProps,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from 'react';
import { cn } from '@/lib/cn';
import { type Glyph, glyphProps } from '@/lib/glyph';
import { IconButton } from '@/components/atoms/icon-button';
import { Badge } from '@/components/atoms/badge/badge';
import { Icon } from '@/components/atoms/icon/icon';
import { SearchField } from '@/components/molecules/search-field/search-field';
import { EmptyState } from '@/components/molecules/empty-state/empty-state';

export interface ModuleSearchItem {
  /** A stable key. */
  id: string;
  /** What it is called. */
  label: string;
  /** Destination; rendered as a link so the product's router can intercept the click. */
  href?: string;
  /** Action instead of a destination (open the profile, start a tour). */
  onSelect?: () => void;
  /** Kind of destination shown as a badge ("Module", "Section"). */
  category?: string;
  /** Extra words that also match: synonyms, old names, the other language. */
  keywords?: string;
  /** The icon before the name. */
  icon?: Glyph;
  /** Listed while the query is empty. When no item is primary, every item is listed. */
  primary?: boolean;
}

export interface ModuleSearchProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Where people can go and what they can do. */
  items: ModuleSearchItem[];
  /** Name of the trigger and the dialog ("Search the app"). */
  label: string;
  /** The example inside the field, which also names it. */
  placeholder: string;
  /** Name of the results list. */
  resultsLabel: string;
  /** Empty-result heading; receives the trimmed query. */
  emptyTitle: (query: string) => string;
  /** What to try when nothing matches. */
  emptyDescription?: string;
  /** Names the button that clears the field. */
  clearLabel?: string;
  /** Shows the search open and in place, with no backdrop; only for the documentation. */
  inline?: boolean;
  /** Ctrl+K (⌘K on Apple devices) opens and closes the search. Default true. */
  shortcut?: boolean;
}

const subscribeNever = () => () => {};
const appleShortcut = () => (/Mac|iPhone|iPad/i.test(navigator.platform) ? '⌘K' : 'Ctrl K');

function normalize(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
}

/**
 * App-wide search: an icon button (and Ctrl+K) opens a modal that filters the product's modules,
 * sections and actions as the user types. Arrows move, Enter opens the highlighted result,
 * Escape clears the query and then closes. Accents and case are ignored.
 */
export function ModuleSearch({
  items,
  label,
  placeholder,
  resultsLabel,
  emptyTitle,
  emptyDescription,
  clearLabel,
  inline = false,
  shortcut = true,
  className,
  ...props
}: ModuleSearchProps) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const options = useRef<(HTMLElement | null)[]>([]);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const shortcutLabel = useSyncExternalStore(subscribeNever, appleShortcut, () => 'Ctrl K');

  const results = useMemo(() => {
    const q = normalize(query);
    if (!q) {
      const primary = items.filter((item) => item.primary);
      return primary.length ? primary : items;
    }
    return items.filter((item) =>
      normalize(`${item.label} ${item.category ?? ''} ${item.keywords ?? ''}`).includes(q),
    );
  }, [items, query]);

  const show = () => {
    setQuery('');
    setActive(0);
    setOpen(true);
  };

  useEffect(() => {
    if (!shortcut) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setQuery('');
        setActive(0);
        setOpen((value) => !value);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [shortcut]);

  useEffect(() => {
    const node = dialog.current;
    if (!node || inline) return;
    if (open && !node.open) {
      node.showModal();
      input.current?.focus();
    }
    if (!open && node.open) node.close();
  }, [inline, open]);

  useEffect(() => {
    options.current[active]?.scrollIntoView?.({ block: 'nearest' });
  }, [active]);

  const pick = (item: ModuleSearchItem) => {
    setOpen(false);
    item.onSelect?.();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const count = results.length;
    if (event.key === 'ArrowDown' && count) {
      event.preventDefault();
      setActive((index) => (index + 1) % count);
    } else if (event.key === 'ArrowUp' && count) {
      event.preventDefault();
      setActive((index) => (index - 1 + count) % count);
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault();
      options.current[active]?.click();
    }
  };

  const listId = `${id}-results`;
  const optionId = (index: number) => `${id}-option-${index}`;

  return (
    <div {...props} className={cn('inline-flex', inline && 'w-full', className)}>
      <IconButton
        aria-haspopup="dialog"
        className={inline ? 'hidden' : undefined}
        icon={Search}
        aria-label={label}
        onClick={show}
        variant="secondary"
      />
      <dialog
        aria-label={label}
        open={inline ? true : undefined}
        className={cn(
          'max-h-[min(80dvh,40rem)] w-[min(36rem,calc(100vw-2rem))] flex-col rounded-(--w-radius-surface) border border-border bg-surface p-0 text-fg open:flex',
          inline
            ? 'static m-0 w-full'
            : [
                'mx-auto mt-[12dvh] mb-auto -translate-y-(--w-offset-xs) opacity-0 transition-[opacity,translate,display,overlay] transition-discrete duration-(--w-duration-base) ease-(--w-easing-exit) motion-reduce:transition-none',
                'open:translate-y-0 open:opacity-100 open:ease-(--w-easing-enter) starting:open:-translate-y-(--w-offset-xs) starting:open:opacity-0',
                'backdrop:bg-scrim',
              ].join(' '),
        )}
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        ref={dialog}
      >
        <div className="border-b border-border p-(--w-inset-md)">
          <SearchField
            aria-activedescendant={results.length ? optionId(active) : undefined}
            aria-autocomplete="list"
            aria-controls={results.length ? listId : undefined}
            aria-expanded={results.length > 0}
            aria-label={placeholder}
            className="min-w-0"
            clearLabel={clearLabel}
            onKeyDown={onKeyDown}
            onValueChange={(value) => {
              setQuery(value);
              setActive(0);
            }}
            placeholder={placeholder}
            ref={input}
            role="combobox"
            shortcut={shortcut ? shortcutLabel : undefined}
            value={query}
          />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-(--w-inset-xs)">
          {results.length === 0 ? (
            <div role="status" className="p-(--w-inset-sm)">
              <EmptyState
                title={emptyTitle(query.trim())}
                description={emptyDescription}
                level={3}
              />
            </div>
          ) : (
            <div
              aria-label={resultsLabel}
              className="grid gap-(--w-gap-3xs)"
              id={listId}
              role="listbox"
            >
              {results.map((item, index) => {
                const common = {
                  'aria-selected': index === active,
                  className:
                    'flex min-h-touch w-full cursor-pointer items-center justify-between gap-(--w-gap-md) border-0 bg-transparent px-(--w-inset-field) py-0 text-start font-body text-body-sm text-fg no-underline transition-colors duration-(--w-duration-base) ease-standard focus-visible:-outline-offset-2 aria-selected:bg-canvas aria-selected:text-link',
                  id: optionId(index),
                  onMouseEnter: () => setActive(index),
                  ref: (node: HTMLElement | null) => {
                    options.current[index] = node;
                  },
                  role: 'option',
                  tabIndex: -1,
                } as const;
                const content = (
                  <>
                    <span className="flex min-w-0 items-center gap-(--w-gap-sm)">
                      {item.icon && <Icon {...glyphProps(item.icon)} size="sm" />}
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.category && <Badge variant="subtle">{item.category}</Badge>}
                  </>
                );
                return (
                  <div key={item.id} role="presentation">
                    {item.href ? (
                      <a {...common} href={item.href} onClick={() => pick(item)}>
                        {content}
                      </a>
                    ) : (
                      <button {...common} onClick={() => pick(item)} type="button">
                        {content}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
