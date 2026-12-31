'use client';

import { ChevronDown } from 'lucide-react';
import {
  type ComponentProps,
  type KeyboardEvent,
  type Ref,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { Avatar } from '@/components/atoms/avatar/avatar';
import { Button, type ButtonSize } from '@/components/atoms/button/button';
import { Icon } from '@/components/atoms/icon/icon';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';
import { type Glyph, glyphProps } from '@/lib/glyph';
import { InactiveTooltip, useInactive } from '@/lib/inactive';

export type DropdownMenuItem = DisabledState & {
  /** Shows the item in red: it deletes something or signs out. */
  danger?: boolean;
  /** Makes the item a link to this address. */
  href?: string;
  /** The icon before the text. */
  icon?: Glyph;
  /** What the item does, a verb and its object. */
  label: string;
  /** Called when the person chooses the item. */
  onSelect?: () => void;
};

/** The signed-in person on the button of the menu. */
export interface DropdownMenuIdentity {
  /** A second line under the name, such as the role. */
  detail?: string;
  /** The full name. */
  name: string;
  /** The address of the photo; without it the avatar shows the initials. */
  src?: string;
}

export interface DropdownMenuProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The edge of the button the menu lines up with. */
  align?: 'end' | 'start';
  /** Shows the list open on the first render, as in a documentation example. */
  defaultOpen?: boolean;
  /** The icon of a button with no text; pair it with `iconOnly`. */
  icon?: Glyph;
  /** Shows only the icon; `label` still names the button. */
  iconOnly?: boolean;
  /** Shows the person as the button: photo, name and detail. */
  identity?: DropdownMenuIdentity;
  /** The actions, in order; those in red go last. */
  items: DropdownMenuItem[];
  /** The text of the button, or its name when it shows only an icon. */
  label: string;
  /** The size of the button with text. */
  size?: ButtonSize;
  /** Classes for the button, such as its width. */
  triggerClassName?: string;
  /** The look of the button with text: text alone, or a border and a chevron. */
  variant?: 'ghost' | 'secondary';
}

interface ItemProps {
  item: DropdownMenuItem;
  onKeyDown: (event: KeyboardEvent) => void;
  onRun: () => void;
  ref: Ref<HTMLElement>;
}

function Item({ item, onKeyDown, onRun, ref }: ItemProps) {
  const disabled = item.disabled === true;
  const state = useInactive(disabled && item.disabledReason);
  const shared = {
    role: 'menuitem',
    tabIndex: -1,
    'aria-describedby': state.describedBy,
    'data-menu-item': item.danger ? 'danger' : '',
    className: cn(
      'box-border flex min-h-touch w-full cursor-pointer items-center gap-2.5 border-0 bg-transparent px-3.5 py-0 text-start font-body text-body-sm whitespace-nowrap no-underline transition-colors duration-(--w-duration-fast) ease-standard hover:not-aria-disabled:bg-accent-subtle focus-visible:-outline-offset-2 focus-visible:bg-accent-subtle aria-disabled:cursor-not-allowed aria-disabled:opacity-(--w-opacity-disabled)',
      item.danger
        ? 'text-danger'
        : 'text-fg hover:not-aria-disabled:text-link focus-visible:text-link',
    ),
    onClick: onRun,
    onKeyDown,
  } as const;
  const content = (
    <>
      {item.icon && <Icon {...glyphProps(item.icon)} size="sm" />}
      {item.label}
    </>
  );
  return (
    <InactiveTooltip
      className="w-full"
      id={state.id}
      keep={Boolean(item.disabledReason)}
      reason={state.reason}
    >
      {item.href && !disabled ? (
        <a {...shared} href={item.href} ref={ref as Ref<HTMLAnchorElement>}>
          {content}
        </a>
      ) : (
        <button
          {...shared}
          type="button"
          aria-disabled={disabled || undefined}
          ref={ref as Ref<HTMLButtonElement>}
        >
          {content}
        </button>
      )}
    </InactiveTooltip>
  );
}

/**
 * A button that opens a list of actions: those of a post, of a row or of an account. The arrows
 * move through the list, Enter runs an action and Escape closes it and returns to the button.
 */
export function DropdownMenu({
  align = 'start',
  className,
  defaultOpen = false,
  icon,
  iconOnly = false,
  identity,
  items,
  label,
  size = 'md',
  triggerClassName,
  variant = 'ghost',
  ...props
}: DropdownMenuProps) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);
  const rootRef = useRef<HTMLDivElement>(null);
  const entries = useRef<(HTMLElement | null)[]>([]);
  const last = items.length - 1;

  const openAt = (index: number) => {
    setOpen(true);
    requestAnimationFrame(() => entries.current[index]?.focus());
  };
  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) document.getElementById(`${id}-trigger`)?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [open]);

  const trigger = {
    id: `${id}-trigger`,
    'aria-controls': `${id}-menu`,
    'aria-expanded': open,
    'aria-haspopup': 'menu',
    onClick: () => (open ? close(false) : openAt(0)),
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      openAt(event.key === 'ArrowDown' ? 0 : last);
    },
  } as const;

  const onItemKeyDown = (event: KeyboardEvent, index: number) => {
    const moves: Record<string, number | undefined> = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next !== undefined) {
      event.preventDefault();
      entries.current[next]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (event.key === 'Tab') {
      close(false);
    }
  };

  return (
    <div data-menu="" className={cn('relative inline-flex', className)} ref={rootRef} {...props}>
      {identity ? (
        <button
          {...trigger}
          type="button"
          data-menu-identity=""
          className={cn(
            'group/identity inline-flex min-h-touch cursor-pointer items-center gap-2.5 rounded-control border border-transparent bg-transparent px-2 py-1 text-start text-fg transition-colors duration-(--w-duration-fast) ease-standard hover:bg-subtle aria-expanded:bg-subtle',
            triggerClassName,
          )}
        >
          <span aria-hidden="true" className="inline-flex">
            <Avatar loading="eager" name={identity.name} size="sm" src={identity.src} />
          </span>
          <span className="grid min-w-0">
            <span className="truncate font-body text-body-sm font-(weight:--w-weight-emphasis)">
              {identity.name}
            </span>
            {identity.detail && (
              <>
                {/* The space keeps the name and the detail apart in the name of the button. */}{' '}
                <span className="truncate font-body text-caption text-fg-muted">
                  {identity.detail}
                </span>
              </>
            )}
          </span>
          <Icon
            icon={ChevronDown}
            size="sm"
            tone="secondary"
            className="transition-[rotate] duration-(--w-duration-base) ease-standard group-aria-expanded/identity:rotate-180"
          />
        </button>
      ) : iconOnly && icon ? (
        <IconButton
          {...trigger}
          aria-label={label}
          className={triggerClassName}
          icon={icon}
          variant="secondary"
        />
      ) : (
        <Button
          {...trigger}
          {...(variant === 'secondary' ? { variant, icon: ChevronDown } : { variant })}
          className={triggerClassName}
          size={size}
        >
          {label}
        </Button>
      )}
      <div
        id={`${id}-menu`}
        role="menu"
        aria-labelledby={`${id}-trigger`}
        data-menu-list={align}
        data-open={open || undefined}
        className={cn(
          'invisible absolute top-full z-(--w-z-index-overlay) mt-1.5 grid w-max min-w-[max(100%,12rem)] -translate-y-1.5 rounded-control border border-border-strong bg-surface px-0 py-1.5 opacity-0 shadow-(--w-shadow-overlay) transition-[opacity,translate,visibility] duration-(--w-duration-base) ease-exit data-open:visible data-open:translate-y-0 data-open:opacity-100 data-open:ease-enter',
          align === 'end' ? 'end-0' : 'start-0',
        )}
      >
        {items.map((item, index) => (
          <Item
            key={`${index}-${item.label}`}
            item={item}
            ref={(node) => {
              entries.current[index] = node;
            }}
            onKeyDown={(event) => onItemKeyDown(event, index)}
            onRun={() => {
              if (item.disabled) return;
              item.onSelect?.();
              close(!item.href);
            }}
          />
        ))}
      </div>
    </div>
  );
}
