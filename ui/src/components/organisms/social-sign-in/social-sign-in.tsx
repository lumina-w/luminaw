'use client';

import type { LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Button } from '@/components/atoms/button';
import { Divider } from '@/components/atoms/divider/divider';
import { brandIcons } from '@/icons/brand-icons';
import { cn } from '@/lib/cn';

export type SocialProvider = 'google' | 'github' | 'linkedin';

export interface SocialSignInLabels {
  /** Accessible name of each provider button ("Continue with Google"). */
  providers: Partial<Record<SocialProvider, string>>;
  /** Text of the divider between the providers and the form ("or with your email"). */
  divider: string;
}

export interface SocialSignInProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Providers in the order shown, one equal column each. */
  providers: readonly SocialProvider[];
  /** Every text, in the language of the product. */
  labels: SocialSignInLabels;
  /** Called with the provider the person chose. */
  onProvider: (provider: SocialProvider) => void;
  /** While set, the buttons are disabled and this says why ("Signing in"). */
  busy?: string;
}

const providerIcon: Record<SocialProvider, LucideIcon> = {
  google: brandIcons.google,
  github: brandIcons.github,
  linkedin: brandIcons.linkedin,
};

/** Brand names are proper nouns: shown as they are in every language. */
const providerName: Record<SocialProvider, string> = {
  google: 'Google',
  github: 'GitHub',
  linkedin: 'LinkedIn',
};

/**
 * Buttons for the identity providers, one equal column each, then an "or" divider. Each shows the
 * brand logo and name; below the `sm` breakpoint only the logo, so three still fit in one row.
 * The accessible name is always the full label ("Continue with Google").
 */
export function SocialSignIn({
  providers,
  labels,
  onProvider,
  busy,
  className,
  ...props
}: SocialSignInProps) {
  if (providers.length === 0) return null;
  return (
    <div {...props} className={cn('grid gap-(--w-gap-lg)', className)}>
      <div className="grid auto-cols-fr grid-flow-col gap-(--w-gap-md)">
        {providers.map((provider) => (
          <Button
            key={provider}
            type="button"
            variant="secondary"
            className="w-full min-w-0 px-2"
            icon={providerIcon[provider]}
            aria-label={labels.providers[provider] ?? providerName[provider]}
            disabled={busy !== undefined}
            disabledReason={busy ?? ''}
            onClick={() => onProvider(provider)}
          >
            <span className="sr-only sm:not-sr-only">{providerName[provider]}</span>
          </Button>
        ))}
      </div>
      <div className="flex items-center gap-(--w-gap-md) font-display text-label-sm text-fg-muted uppercase">
        <Divider className="w-auto flex-1" />
        {labels.divider}
        <Divider className="w-auto flex-1" />
      </div>
    </div>
  );
}
