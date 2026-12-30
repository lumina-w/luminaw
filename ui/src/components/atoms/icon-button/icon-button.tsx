'use client';

import { Slot } from '@radix-ui/react-slot';
import {
  Children,
  cloneElement,
  type ComponentProps,
  isValidElement,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import type { ButtonLoadingProps } from '@/components/atoms/button/button';
import { Icon } from '@/components/atoms/icon/icon';
import { Spinner } from '@/components/atoms/spinner/spinner';
import { VisuallyHidden } from '@/components/atoms/visually-hidden/visually-hidden';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';
import { type Glyph, glyphProps } from '@/lib/glyph';
import { InactiveTooltip, useInactive } from '@/lib/inactive';

export type IconButtonShape = 'square' | 'circle';
export type IconButtonVariant = 'danger' | 'field' | 'ghost' | 'secondary';

/** An icon button is named by `aria-label`, or by the text of the link it is drawn on. */
export type IconButtonNameProps =
  | {
      /** The accessible name: an icon button has no visible text. */
      'aria-label': string;
      asChild?: false;
      children?: never;
    }
  | {
      'aria-label'?: never;
      /**
       * Gives the look and behaviour of the button to its only child, a link or a router link. The
       * text of the child names it and is read by screen readers only.
       */
      asChild: true;
      /** The link, with its name as text. */
      children: ReactElement;
    };

interface IconButtonOwnProps {
  /** A visible counter after the icon, such as likes; read after the name. */
  count?: number;
  /**
   * The Lucide icon, drawn by Icon at `md` and hidden from assistive technology. A name of the
   * earlier icon set also works until every component uses Lucide.
   */
  icon: Glyph;
  /**
   * Makes it a toggle: sets `aria-pressed` and the pressed colours of the variant. Leave it out
   * for a plain action; `false` is a toggle that is off.
   */
  pressed?: boolean;
  /** The icon while `pressed`, such as EyeOff for Eye; the two cross-fade. */
  pressedIcon?: Glyph;
  /** `square` with the `control` radius, or `circle`; both are 44 px. */
  shape?: IconButtonShape;
  /**
   * `ghost` has no fill until hover; `secondary` is outlined on a surface; `danger` is a ghost in
   * the danger colours, for an action that deletes; `field` is only for a control inside a field,
   * such as the password toggle of Input, and never has a fill.
   */
  variant?: IconButtonVariant;
}

export type IconButtonProps = Omit<
  ComponentProps<'button'>,
  'aria-label' | 'children' | 'disabled'
> &
  IconButtonNameProps &
  DisabledState &
  ButtonLoadingProps &
  IconButtonOwnProps;

const variantClasses: Record<IconButtonVariant, string> = {
  danger:
    'bg-transparent text-danger not-data-inactive:hover:bg-danger-subtle not-data-inactive:active:bg-danger-subtle',
  field: 'bg-transparent text-fg-muted not-data-inactive:hover:text-fg',
  ghost:
    'bg-transparent text-fg-muted not-data-inactive:hover:bg-subtle not-data-inactive:hover:text-fg not-data-inactive:active:bg-subtle',
  secondary:
    'border border-border-strong bg-surface text-fg not-data-inactive:hover:bg-subtle not-data-inactive:active:bg-subtle',
};

const pressedClasses: Record<IconButtonVariant, string> = {
  danger: 'bg-danger-subtle',
  field: 'text-fg',
  ghost: 'bg-accent-subtle text-link',
  secondary: 'bg-accent-subtle text-link',
};

const fade =
  'text-inherit transition-[opacity,scale] duration-(--w-duration-base) ease-standard motion-reduce:transition-none';

/** The glyph, or two glyphs that cross-fade on `pressed`, so the swap eases in and out. */
function PressedGlyph({
  icon,
  pressed,
  pressedIcon,
}: Pick<IconButtonOwnProps, 'icon' | 'pressed' | 'pressedIcon'>) {
  if (!pressedIcon) return <Icon {...glyphProps(icon)} className="text-inherit" />;
  return (
    <span className="relative inline-flex">
      <Icon
        {...glyphProps(icon)}
        className={cn(fade, pressed ? 'scale-75 opacity-0' : 'scale-100 opacity-100')}
      />
      <Icon
        {...glyphProps(pressedIcon)}
        className={cn(
          'absolute inset-0',
          fade,
          pressed ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
        )}
      />
    </span>
  );
}

export function IconButton({
  'aria-label': label,
  asChild = false,
  children,
  className,
  count,
  disabled = false,
  disabledReason,
  icon,
  loading = false,
  loadingReason,
  onClick,
  pressed,
  pressedIcon,
  shape = 'square',
  type = 'button',
  variant = 'ghost',
  ...props
}: IconButtonProps) {
  const inactive = disabled || loading;
  const state = useInactive(
    disabled ? disabledReason : loading && loadingReason,
    props['aria-describedby'],
  );
  const counted = count !== undefined;
  const content = (name: ReactNode) => (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <PressedGlyph icon={icon} pressed={pressed} pressedIcon={pressedIcon} />
      )}
      {name}
      {counted && (
        <>
          {' '}
          <span className="border-s border-current ps-2 font-mono text-(length:--w-font-label-md-size) leading-none">
            {count}
          </span>
        </>
      )}
    </>
  );
  // With asChild the child keeps its element and props; its text becomes the hidden name.
  const child = asChild ? Children.only(children) : null;
  const Root = asChild ? Slot : 'button';
  return (
    <InactiveTooltip
      id={state.id}
      keep={Boolean(disabledReason || loadingReason)}
      reason={state.reason}
    >
      <Root
        type={asChild ? undefined : type}
        aria-label={counted && label ? `${label} ${count}` : label}
        aria-pressed={pressed}
        {...props}
        aria-busy={loading || undefined}
        aria-describedby={state.describedBy}
        aria-disabled={inactive || undefined}
        data-icon-button={variant}
        data-inactive={inactive || undefined}
        className={cn(
          'inline-flex size-touch shrink-0 cursor-pointer items-center justify-center p-0 no-underline transition-[background-color,border-color,color,scale] duration-(--w-duration-base) ease-standard motion-safe:not-data-inactive:active:scale-[0.94]',
          shape === 'circle' ? 'rounded-(--w-radius-round)' : 'rounded-control',
          variantClasses[variant],
          pressed && pressedClasses[variant],
          pressed &&
            'forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none',
          counted && 'w-auto min-w-touch gap-2 px-3',
          inactive && 'opacity-(--w-opacity-disabled)',
          loading && 'cursor-progress',
          disabled && 'cursor-not-allowed',
          className,
        )}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          if (inactive) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }}
      >
        {isValidElement<{ children?: ReactNode }>(child)
          ? cloneElement(
              child,
              undefined,
              content(<VisuallyHidden>{child.props.children}</VisuallyHidden>),
            )
          : content(null)}
      </Root>
    </InactiveTooltip>
  );
}
