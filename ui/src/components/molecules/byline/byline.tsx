import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Avatar, type AvatarSize } from '@/components/atoms/avatar/avatar';
import { Text } from '@/components/atoms/text/text';
import { TextLink } from '@/components/atoms/text-link/text-link';

export interface BylineProps {
  name: string;
  src?: string;
  href?: string;
  meta?: ReactNode;
  size?: AvatarSize;
  className?: string;
}
/** Author identity with optional linked name and metadata. */
export function Byline({ name, src, href, meta, size = 'sm', className }: BylineProps) {
  return (
    <div className={cn('w-byline', className)}>
      <span aria-hidden="true">
        {src ? (
          <Avatar alt={name} name={name} size={size} src={src} />
        ) : (
          <Avatar name={name} size={size} />
        )}
      </span>
      <div>
        <Text asChild className="w-byline__name">
          <div>{href ? <TextLink href={href}>{name}</TextLink> : name}</div>
        </Text>
        {meta && (
          <Text asChild variant="caption" tone="secondary" className="w-byline__meta">
            <div>{meta}</div>
          </Text>
        )}
      </div>
    </div>
  );
}
