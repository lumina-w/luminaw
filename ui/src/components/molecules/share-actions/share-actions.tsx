'use client';

import { Check, Link as LinkIcon, Mail, Share2 } from 'lucide-react';
import { type ComponentProps, useEffect, useState, useSyncExternalStore } from 'react';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { cn } from '@/lib/cn';
import type { Glyph } from '@/lib/glyph';
import { externalRel } from '@/lib/link';
import { timing } from '@/tokens/timing';

export type ShareNetwork = 'x' | 'linkedin' | 'facebook' | 'whatsapp' | 'email';

export interface ShareTarget {
  /** Where the page is shared. */
  network: ShareNetwork;
  /** The name of the link, such as "Share on LinkedIn". */
  label: string;
}

export interface ShareActionsProps extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /** The full address of the page. */
  url: string;
  /** The title of the page, used as the text of the message. */
  title: string;
  /** The name of the group, such as "Share this article". */
  label: string;
  /** The networks, in order. */
  targets?: readonly ShareTarget[];
  /** Adds a button that copies the address, with this name, such as "Copy link". */
  copyLabel?: string;
  /** The name of that button for two seconds once copied, such as "Link copied". */
  copiedLabel?: string;
  /** Adds the share menu of the system, where there is one, with this name, such as "Share". */
  nativeLabel?: string;
}

const icons: Record<ShareNetwork, Glyph> = {
  x: 'logo-x',
  linkedin: 'logo-linkedin',
  facebook: 'logo-facebook',
  whatsapp: 'logo-whatsapp',
  email: Mail,
};

const subscribeNever = () => () => undefined;

/** The address that shares `url` on a network. */
export function shareHref(network: ShareNetwork, url: string, title: string): string {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  switch (network) {
    case 'x':
      return `https://x.com/intent/post?url=${u}&text=${t}`;
    case 'linkedin':
      return `https://www.linkedin.com/sharing/share-offsite/?url=${u}`;
    case 'facebook':
      return `https://www.facebook.com/sharer/sharer.php?u=${u}`;
    case 'whatsapp':
      return `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
    case 'email':
      return `mailto:?subject=${t}&body=${u}`;
  }
}

/** The ways to share a page: networks, copy its address and the menu of the system. */
export function ShareActions({
  url,
  title,
  label,
  targets = [],
  copyLabel,
  copiedLabel,
  nativeLabel,
  className,
  ...props
}: ShareActionsProps) {
  const [copied, setCopied] = useState(false);
  const canShare = useSyncExternalStore(
    subscribeNever,
    () => typeof navigator.share === 'function',
    () => false,
  );

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), timing.copiedDwell);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <div
      role="group"
      aria-label={label}
      className={cn('flex flex-wrap gap-2', className)}
      {...props}
    >
      {nativeLabel != null && canShare ? (
        <IconButton
          icon={Share2}
          aria-label={nativeLabel}
          variant="secondary"
          onClick={() => {
            navigator.share({ url, title }).catch(() => undefined);
          }}
        />
      ) : undefined}
      {targets.map((target) => (
        <IconButton key={target.network} asChild icon={icons[target.network]} variant="secondary">
          <a
            href={shareHref(target.network, url, title)}
            {...(target.network !== 'email' && { rel: externalRel('_blank'), target: '_blank' })}
          >
            {target.label}
          </a>
        </IconButton>
      ))}
      {copyLabel != null ? (
        <IconButton
          icon={copied ? Check : LinkIcon}
          aria-label={copied ? (copiedLabel ?? copyLabel) : copyLabel}
          variant="secondary"
          onClick={() => {
            navigator.clipboard
              .writeText(url)
              .then(() => setCopied(true))
              .catch(() => undefined);
          }}
        />
      ) : undefined}
    </div>
  );
}
