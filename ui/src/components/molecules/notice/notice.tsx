import { CircleAlert, CircleCheck, Info, type LucideIcon, TriangleAlert } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export type NoticeTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

export interface NoticeProps extends Omit<ComponentProps<'div'>, 'role' | 'title'> {
  /** The body: what happened or what to do. */
  children: ReactNode;
  /** The icon that leads the message, other than the one of its tone. */
  icon?: LucideIcon;
  /** The message in a few words, such as "Draft saved". */
  title?: ReactNode;
  /** The kind of message; each tone has its own icon and surface. */
  tone?: NoticeTone;
}

const tones: Record<NoticeTone, { icon: LucideIcon; root: string; text: string }> = {
  info: { icon: Info, root: 'border-info bg-info-subtle', text: 'text-info' },
  success: { icon: CircleCheck, root: 'border-success bg-success-subtle', text: 'text-success' },
  warning: { icon: TriangleAlert, root: 'border-warning bg-warning-subtle', text: 'text-warning' },
  danger: { icon: CircleAlert, root: 'border-danger bg-danger-subtle', text: 'text-danger' },
  neutral: { icon: Info, root: 'border-border-strong bg-subtle', text: 'text-fg' },
};

/**
 * A message inside the page: the outcome of a form, a warning, a note. A danger is announced at
 * once; the other outcomes are announced when the person stops; a neutral note is not.
 */
export function Notice({
  children,
  className,
  icon,
  title,
  tone = 'success',
  ...props
}: NoticeProps) {
  const look = tones[tone];
  return (
    <div
      data-notice={tone}
      role={tone === 'danger' ? 'alert' : tone === 'neutral' ? undefined : 'status'}
      className={cn(
        'flex items-start gap-3 border-s-(length:--w-border-width-bar) px-4 py-3 font-body text-caption text-fg',
        look.root,
        className,
      )}
      {...props}
    >
      {/* One line of the text high, so the icon sits on the first line. */}
      <span className={cn('flex h-lh shrink-0 items-center', look.text)}>
        <Icon icon={icon ?? look.icon} />
      </span>
      <div className="grid min-w-0 flex-1 gap-1.5">
        {title && (
          <Text
            variant="label-md"
            className={cn('m-0 flex min-h-lh items-center uppercase', look.text)}
          >
            {title}
          </Text>
        )}
        <div>{children}</div>
      </div>
    </div>
  );
}
