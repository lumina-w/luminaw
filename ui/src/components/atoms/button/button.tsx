'use client';

import { Slot, Slottable } from '@radix-ui/react-slot';
import type { LucideIcon } from 'lucide-react';
import { useId, useState, type ComponentProps, type MouseEvent, type ReactNode } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { Spinner } from '@/components/atoms/spinner/spinner';
import { Tooltip } from '@/components/atoms/tooltip/tooltip';
import { cn } from '@/lib/cn';
import { describedBy, type DisabledState } from '@/lib/disabled';

export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'dangerGhost';

/** Filled and outlined buttons always lead with an icon; the ghost variants never carry one. */
export type ButtonIconProps =
  | {
      /**
       * The Lucide icon before the label, drawn by Icon at `sm`; required on `primary`,
       * `secondary` and `danger`, not accepted on `ghost` and `dangerGhost`.
       */
      icon: LucideIcon;
      /** `primary` for the main action, `secondary` for the others, `danger` to destroy. */
      variant?: 'primary' | 'secondary' | 'danger';
    }
  | {
      icon?: never;
      /** `ghost` and `dangerGhost` for low-emphasis actions. */
      variant: 'ghost' | 'dangerGhost';
    };

/**
 * A loading button shows a spinner in place of the icon, keeps its label, is disabled until the
 * action ends and says what is running in a tooltip.
 */
export type ButtonLoadingProps =
  | { loading?: false; loadingReason?: string }
  | {
      /**
       * Shows a Spinner in place of the icon (also on the variants without one), sets `aria-busy`
       * and `aria-disabled` and ignores clicks until the action ends. Pair it with `loadingReason`.
       */
      loading: boolean;
      /** What is running, shown by a Tooltip on hover and focus and read as its description. */
      loadingReason: string;
    };

export type ButtonProps = Omit<ComponentProps<'button'>, 'disabled'> &
  ButtonIconProps &
  DisabledState &
  ButtonLoadingProps & {
    /**
     * Renders the single child element with the look and behaviour of the button instead of a
     * `button`: an anchor or a router link that must look like an action.
     */
    asChild?: boolean;
    /** The label, passed by the product in its language. */
    children?: ReactNode;
    /** Stretches the button to the width of its container. */
    fullWidth?: boolean;
    /** The height: `sm` 40, `md` 44 or `lg` 50 px; `sm` keeps a 44 px hit area. */
    size?: ButtonSize;
  };

// A forced-colors border keeps the shape of a button drawn only by its fill.
const variantClasses: Record<ButtonVariant, string> = {
  danger:
    'bg-action-danger text-on-action not-data-inactive:hover:bg-action-danger-hover not-data-inactive:active:bg-action-danger-hover forced-colors:border',
  dangerGhost:
    'bg-transparent text-danger not-data-inactive:hover:bg-danger-subtle not-data-inactive:active:bg-danger-subtle',
  ghost:
    'bg-transparent text-link not-data-inactive:hover:bg-subtle not-data-inactive:active:bg-subtle',
  primary:
    'bg-action text-on-action not-data-inactive:hover:bg-action-hover not-data-inactive:active:bg-action-hover forced-colors:border',
  secondary:
    'border border-border-strong bg-surface text-fg not-data-inactive:hover:bg-subtle not-data-inactive:active:bg-subtle',
};

const sizeClasses: Record<ButtonSize, string> = {
  // The small size keeps a 44 px hit area around its 40 px box.
  sm: "h-control-sm px-3 text-button-sm before:absolute before:inset-x-0 before:top-1/2 before:h-touch before:-translate-y-1/2 before:content-['']",
  md: 'h-control-md px-4 text-button',
  lg: 'h-control-lg px-5 text-button',
};

export function Button({
  asChild = false,
  children,
  className,
  disabled = false,
  disabledReason,
  fullWidth = false,
  icon,
  loading = false,
  loadingReason,
  onClick,
  size = 'md',
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  const reasonId = useId();
  const [open, setOpen] = useState(false);
  const inactive = disabled || loading;
  const ghost = variant === 'ghost' || variant === 'dangerGhost';
  const reason = disabled ? disabledReason : loading ? loadingReason : undefined;
  const Root = asChild ? Slot : 'button';
  const button = (
    <Root
      type={asChild ? undefined : type}
      {...props}
      aria-busy={loading || undefined}
      aria-describedby={describedBy(props['aria-describedby'], reason && reasonId)}
      aria-disabled={inactive || undefined}
      data-button={variant}
      data-inactive={inactive || undefined}
      className={cn(
        'relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-control font-display whitespace-nowrap uppercase no-underline transition-[background-color,border-color,color,scale] duration-(--w-duration-base) ease-standard motion-safe:not-data-inactive:active:scale-[0.97]',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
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
      {loading ? <Spinner size="sm" /> : !ghost && icon && <Icon icon={icon} size="sm" />}
      <Slottable>{children}</Slottable>
    </Root>
  );
  // A button that can become inactive keeps its tooltip mounted and closed while it is available:
  // wrapping it only when the reason appears would mount it again and drop the keyboard focus.
  if (!disabledReason && !loadingReason) return button;
  return (
    <Tooltip
      className={fullWidth ? 'w-full' : undefined}
      content={reason ?? ''}
      describeChild={false}
      id={reasonId}
      open={open && reason !== undefined}
      onOpenChange={setOpen}
    >
      {button}
    </Tooltip>
  );
}
