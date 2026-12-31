import type { LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Button, type ButtonIconProps } from '@/components/atoms/button/button';
import { DropdownMenu } from '@/components/molecules/dropdown-menu/dropdown-menu';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';

export type ActionBarAction = DisabledState & {
  /** Makes the action a link to this address. */
  href?: string;
  /** The icon before the text. */
  icon: LucideIcon;
  /** A key unique among the actions. */
  id: string;
  /** What the action does, a verb and its object. */
  label: string;
  /** Shows a spinner on the button and ignores clicks. */
  loading?: boolean;
  /** What is running, in the tooltip of the button; the label without it. */
  loadingReason?: string;
  /** Called when the person chooses the action. */
  onSelect?: () => void;
  /** `danger` for an action that deletes or cannot be undone. */
  tone?: 'danger' | 'default';
};

export interface ActionBarProps extends Omit<ComponentProps<'div'>, 'children' | 'role'> {
  /** The actions by importance: the first is the main one. */
  actions: readonly ActionBarAction[];
  /** The edge of the container the bar lines up with. */
  align?: 'end' | 'start';
  /** What the actions are about, such as "Actions of the proposal". */
  label: string;
  /** The name of the button that opens the rest of the actions. */
  moreLabel: string;
  /** How many actions stay as buttons; the others go into a menu. */
  visible?: number;
}

/** The look of an action: the main one is filled, and one that deletes is quiet unless it leads. */
function lookOf({ icon, tone }: ActionBarAction, main: boolean): ButtonIconProps {
  if (tone === 'danger') return main ? { variant: 'danger', icon } : { variant: 'dangerGhost' };
  return { variant: main ? 'primary' : 'secondary', icon };
}

/**
 * The actions a record allows. The main one sits at the end of the row, and those that do not fit
 * in `visible` go into a menu at the start.
 */
export function ActionBar({
  actions,
  align = 'start',
  className,
  label,
  moreLabel,
  visible = 3,
  ...props
}: ActionBarProps) {
  const rest = actions.slice(visible);
  return (
    <div
      role="group"
      aria-label={label}
      data-action-bar={align}
      // Wrapped the other way round, so a main action that does not fit takes the first line.
      className={cn(
        'flex flex-wrap-reverse items-center gap-2',
        align === 'end' && 'justify-end',
        className,
      )}
      {...props}
    >
      {rest.length > 0 && (
        <DropdownMenu
          icon="dots-three"
          iconOnly
          items={rest.map(
            ({ disabled, disabledReason, href, icon, label: text, onSelect, tone }) => ({
              disabled: disabled ?? false,
              disabledReason: disabledReason ?? '',
              danger: tone === 'danger',
              href,
              icon,
              label: text,
              onSelect,
            }),
          )}
          label={moreLabel}
        />
      )}
      {actions
        .slice(0, visible)
        .map((action, index) => {
          const { disabled, disabledReason, href, id, label: text, loading = false } = action;
          const shared = {
            ...lookOf(action, index === 0),
            disabled: disabled ?? false,
            disabledReason: disabledReason ?? '',
            loading,
            loadingReason: action.loadingReason ?? text,
            size: 'sm',
          } as const;
          return href ? (
            <Button key={id} asChild {...shared}>
              <a href={href}>{text}</a>
            </Button>
          ) : (
            <Button key={id} onClick={action.onSelect} {...shared}>
              {text}
            </Button>
          );
        })
        .reverse()}
    </div>
  );
}
