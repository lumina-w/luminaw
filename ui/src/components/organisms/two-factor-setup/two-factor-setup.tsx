'use client';

import { type ComponentProps, useState } from 'react';
import { Button } from '@/components/atoms/button';
import { Code } from '@/components/atoms/code/code';
import { Text } from '@/components/atoms/text';
import {
  CodeVerification,
  type CodeVerificationLabels,
} from '@/components/organisms/code-verification/code-verification';
import { authForm } from '@/lib/auth-layout';
import { cn } from '@/lib/cn';

export interface TwoFactorSetupLabels extends CodeVerificationLabels {
  /** First instruction: which apps work and what to do with the QR code. */
  scan: string;
  /** Alternative text of the QR code image. */
  qrAlt: string;
  /** Introduces the key for apps that cannot scan ("Or type this key"). */
  manualEntry: string;
  copySecret: string;
  /** State after copying ("Key copied"). */
  copied: string;
}

export interface TwoFactorSetupProps extends Omit<ComponentProps<'div'>, 'children' | 'onSubmit'> {
  /** Every text, in the language of the product. */
  labels: TwoFactorSetupLabels;
  /** QR code image of the `otpauth://` link: a data URI or a URL the auth server gave. */
  qrCode: string;
  /** The same key as text, for apps that cannot scan. */
  secret: string;
  /** Called with the first code; the product reports the outcome outside the form. */
  onSubmit: (code: string) => void;
  /** The answer is on its way: the main button spins and does nothing. */
  pending?: boolean;
}

/**
 * Links an authenticator app: the instruction, the QR code and its key as text with a copy
 * button, all centred, then the first code the app shows, which confirms the link.
 */
export function TwoFactorSetup({
  labels,
  qrCode,
  secret,
  onSubmit,
  pending,
  className,
  ...props
}: TwoFactorSetupProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(secret);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div {...props} className={cn(authForm, className)}>
      <div className="grid justify-items-center gap-(--w-gap-lg) text-center">
        <Text>{labels.scan}</Text>
        <img
          className="size-(--w-size-qr) rounded-(--w-radius-surface) bg-surface p-(--w-inset-xs)"
          data-surface="light"
          src={qrCode}
          alt={labels.qrAlt}
          width={192}
          height={192}
        />
        <div className="flex flex-wrap items-center justify-center gap-(--w-gap-xs)">
          <Text tone="secondary">{labels.manualEntry}</Text>
          <Code className="break-all">{secret}</Code>
          <Button type="button" variant="ghost" size="sm" onClick={() => void copy()}>
            {copied ? labels.copied : labels.copySecret}
          </Button>
        </div>
      </div>
      <CodeVerification labels={labels} onSubmit={onSubmit} pending={pending} />
    </div>
  );
}
