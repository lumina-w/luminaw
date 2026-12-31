import type { ComponentProps, ReactNode } from 'react';
import { Avatar, type AvatarSize } from '@/components/atoms/avatar/avatar';
import { Link } from '@/components/atoms/link/link';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface BylineProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The page of the author; without it the name is plain text. */
  href?: string;
  /** A second line in the caption style, such as a role or a date. */
  meta?: ReactNode;
  /** The name of the author; its initials stand in for a missing photo. */
  name: string;
  /** The size of the avatar. */
  size?: AvatarSize;
  /** The address of the photo. */
  src?: string;
}

/** Who wrote it: an avatar next to the name, with an optional second line. */
export function Byline({ className, href, meta, name, size = 'sm', src, ...props }: BylineProps) {
  return (
    <div className={cn('flex items-center gap-3', className)} {...props}>
      <Avatar name={name} size={size} src={src} />
      <div className="min-w-0">
        <Text asChild>
          <div>{href ? <Link href={href}>{name}</Link> : name}</div>
        </Text>
        {meta && (
          <Text asChild tone="secondary" variant="caption">
            <div>{meta}</div>
          </Text>
        )}
      </div>
    </div>
  );
}
