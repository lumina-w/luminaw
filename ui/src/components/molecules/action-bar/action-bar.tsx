import type { LucideIcon } from 'lucide-react';
import type { DisabledState } from '@/lib/disabled';
import { Button, type ButtonIconProps } from '@/components/atoms/button';
import { DropdownMenu } from '@/components/molecules/dropdown-menu/dropdown-menu';
import { cn } from '@/lib/cn';

export type ActionBarAction = DisabledState & {
  id: string;
  /** Starts with its verb ("Approve", "Send to agent"). */
  label: string;
  icon: LucideIcon;
  onSelect?: () => void;
  href?: string;
  tone?: 'default' | 'danger';
  loading?: boolean;
  /** What is running, in the tooltip of the button; without it, the label. */
  loadingReason?: string;
};

export interface ActionBarProps {
  /** Names the group ("Task actions"). */
  label: string;
  /** In order of importance: the first is the primary button. */
  actions: readonly ActionBarAction[];
  /** How many stay as buttons; the rest go into a "More" menu. */
  visible?: number;
  moreLabel: string;
  align?: 'start' | 'end';
  className?: string;
}

/**
 * The moves a record allows, as buttons: the first is primary, the next secondary, and past
 * `visible` they collapse into a menu. Buttons sit by variant, the primary on the right and the
 * menu on the left. Wraps on small screens.
 */
export function ActionBar({
  label,
  actions,
  visible = 3,
  moreLabel,
  align = 'start',
  className,
}: ActionBarProps) {
  const shown = actions.slice(0, visible);
  const rest = actions.slice(visible);
  return (
    <div
      role="group"
      aria-label={label}
      className={cn('w-action-bar', `w-action-bar--${align}`, className)}
    >
      {rest.length > 0 && (
        <DropdownMenu
          label={moreLabel}
          icon="dots-three"
          iconOnly
          variant="ghost"
          align="start"
          items={rest.map(
            ({ label: text, icon, onSelect, href, tone, disabled, disabledReason }) =>
              disabled
                ? {
                    label: text,
                    icon,
                    onSelect,
                    href,
                    danger: tone === 'danger',
                    disabled,
                    disabledReason,
                  }
                : { label: text, icon, onSelect, href, danger: tone === 'danger' },
          )}
        />
      )}
      {/* Lowest first, so the primary ends on the right. */}
      {shown
        .map((action, index) => ({ action, index }))
        .reverse()
        .map(({ action, index }) => {
          const { id, label: text, icon, onSelect, href, tone } = action;
          // A destructive action that is not the main one stays quiet: danger text, no icon.
          const look: ButtonIconProps =
            tone === 'danger'
              ? index === 0
                ? { variant: 'danger', icon }
                : { variant: 'dangerGhost' }
              : { variant: index === 0 ? 'primary' : 'secondary', icon };
          const { disabled, disabledReason, loading = false, loadingReason = text } = action;
          const state = disabled ? { disabled, disabledReason } : {};
          const shared = {
            ...look,
            ...state,
            loading,
            loadingReason,
            size: 'sm',
          } as const;
          return href ? (
            <Button key={id} asChild {...shared}>
              <a href={href}>{text}</a>
            </Button>
          ) : (
            <Button key={id} onClick={onSelect} {...shared}>
              {text}
            </Button>
          );
        })}
    </div>
  );
}
