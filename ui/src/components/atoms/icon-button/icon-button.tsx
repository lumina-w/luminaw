'use client';

import {
  useId,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type Ref,
} from 'react';
import type { IconName } from '@/icons/icon-data';
import { cn } from '@/lib/cn';
import { describedBy, type DisabledState } from '@/lib/disabled';
import { externalRel } from '@/lib/link';
import { Icon } from '@/components/atoms/icon/icon';
import { Spinner } from '@/components/atoms/spinner/spinner';
import { DisabledReason } from '@/components/atoms/tooltip/tooltip';

type NativeButton = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'className' | 'disabled'
> & {
  ref?: Ref<HTMLButtonElement>;
  href?: undefined;
};
type NativeLink = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
  ref?: Ref<HTMLAnchorElement>;
  /** Renders an `<a>`; external links (`target="_blank"`) get `rel="noopener noreferrer"`. */
  href: string;
};
const blockClick = (event: MouseEvent) => event.preventDefault();

/** Shared wiring of a disabled or loading button or link. */
function useInert(disabled: boolean | undefined, loading: boolean, reason: string | undefined) {
  const id = useId();
  const inert = Boolean(disabled || loading);
  /** Tooltip id, only while disabled with a reason. */
  const hint = disabled && reason ? id : undefined;
  const aria = (own: string | undefined) => ({
    'aria-busy': loading || undefined,
    'aria-disabled': inert || undefined,
    'aria-describedby': describedBy(own, hint),
  });
  return { inert, hint, aria };
}

export type IconButtonSize = 'md' | 'lg';

type IconButtonContentProps = {
  /** Accessible name, rendered as visually hidden text. */
  label: string;
  icon: IconName;
  size?: IconButtonSize;
  /** Visible counter next to the icon (likes, comments); read after the label. */
  count?: number;
  loading?: boolean;
  className?: string;
};

type IconButtonToggleProps =
  | {
      /** Toggle state (`aria-pressed`): theme switch, like, save. */
      pressed?: boolean;
      pressedLabel?: never;
    }
  | {
      /** Toggle state; required when the accessible name changes in the pressed state. */
      pressed: boolean;
      /**
       * Name while pressed, stating the state ("Saved" for "Save"). When set, the name carries
       * the state and `aria-pressed` is left out, so screen readers do not announce it twice.
       */
      pressedLabel: string;
    };

type IconButtonControlProps =
  | (NativeButton & DisabledState & IconButtonToggleProps)
  | (NativeLink & DisabledState & { pressed?: never; pressedLabel?: never });

export type IconButtonProps = IconButtonContentProps & IconButtonControlProps;

export function IconButton(props: IconButtonProps) {
  const {
    label,
    pressedLabel,
    icon,
    size = 'md',
    pressed,
    count,
    loading = false,
    className,
    disabled,
    disabledReason,
    ...rest
  } = props;
  const { inert, hint, aria } = useInert(disabled, loading, disabledReason);
  const name = pressed && pressedLabel ? pressedLabel : label;
  const ariaPressed = pressedLabel ? undefined : pressed;
  const classes = cn(
    'w-icon-button',
    `w-icon-button--${size}`,
    pressed && 'w-icon-button--pressed',
    count !== undefined && 'w-icon-button--count',
    className,
  );
  const content = (
    <>
      {loading ? <Spinner size={size} /> : <Icon name={icon} size={size} />}
      <span className="w-sr-only">{name}</span>
      {count !== undefined && (
        <>
          {' '}
          <span className="w-icon-button__count">{count}</span>
        </>
      )}
    </>
  );

  if (rest.href !== undefined) {
    const { href, target, rel, onClick, ...anchor } = rest;
    return (
      <DisabledReason id={hint} reason={disabledReason}>
        <a
          className={classes}
          href={inert ? undefined : href}
          rel={inert ? undefined : externalRel(target, rel)}
          role={inert ? 'link' : undefined}
          tabIndex={inert ? 0 : undefined}
          target={inert ? undefined : target}
          {...anchor}
          {...aria(anchor['aria-describedby'])}
          onClick={inert ? blockClick : onClick}
        >
          {content}
        </a>
      </DisabledReason>
    );
  }

  const { type = 'button', onClick, ...button } = rest;
  return (
    <DisabledReason id={hint} reason={disabledReason}>
      <button
        aria-pressed={ariaPressed}
        className={classes}
        type={type}
        {...button}
        {...aria(button['aria-describedby'])}
        onClick={inert ? blockClick : onClick}
      >
        {content}
      </button>
    </DisabledReason>
  );
}
