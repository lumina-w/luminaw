'use client';

import { type ComponentProps, useState } from 'react';
import { cn } from '@/lib/cn';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Extra classes for layout only, such as a margin; never a colour or a size. */
  className?: string;
  /** When the photo loads: `lazy`, or `eager` for one visible as the page opens. */
  loading?: 'eager' | 'lazy';
  /** The person's name; its initials show without a photo. */
  name: string;
  /** The diameter: `sm` 28, `md` 40, `lg` 56 or `xl` 104 px. */
  size?: AvatarSize;
  /** The address of the photo. Left out, or when it cannot load, the initials show. */
  src?: string;
}

const pixels: Record<AvatarSize, number> = { sm: 28, md: 40, lg: 56, xl: 104 };

const sizeClasses: Record<AvatarSize, string> = {
  sm: 'size-(--w-size-avatar-sm) text-[length:calc(var(--w-size-avatar-sm)*0.4)]',
  md: 'size-(--w-size-avatar-md) text-[length:calc(var(--w-size-avatar-md)*0.36)]',
  lg: 'size-(--w-size-avatar-lg) text-[length:calc(var(--w-size-avatar-lg)*0.34)]',
  xl: 'size-(--w-size-avatar-xl) text-[length:calc(var(--w-size-avatar-xl)*0.28)]',
};

/** The first letter of the first and the last word, such as "AT" for "Ana María Torres". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  const ends = words.length > 1 ? [words[0], words[words.length - 1]] : [words[0]];
  return ends
    .map((word) => Array.from(word ?? '')[0] ?? '')
    .join('')
    .toLocaleUpperCase();
}

/**
 * The person's photo in a circle, or the initials of their name. It is decorative: the name is in
 * text next to it, or names the control it sits in.
 */
export function Avatar({
  className,
  loading = 'lazy',
  name,
  size = 'md',
  src,
  ...props
}: AvatarProps) {
  // The address that failed, not a flag, so a new photo is tried again.
  const [failed, setFailed] = useState<string>();
  return (
    <span
      {...props}
      aria-hidden="true"
      data-size={size}
      className={cn(
        'inline-flex flex-none items-center justify-center overflow-hidden rounded-(--w-radius-round) bg-accent-subtle font-display leading-none font-(weight:--w-weight-mark) text-link select-none forced-colors:border',
        sizeClasses[size],
        className,
      )}
    >
      {src && src !== failed ? (
        <img
          alt=""
          className="size-full object-cover"
          decoding="async"
          height={pixels[size]}
          loading={loading}
          onError={() => setFailed(src)}
          src={src}
          width={pixels[size]}
        />
      ) : (
        initials(name)
      )}
    </span>
  );
}
