import { Check, X } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Button } from '@/components/atoms/button/button';
import { Text } from '@/components/atoms/text/text';
import { CookiePreferences } from '@/components/molecules/cookie-preferences/cookie-preferences';
import { cn } from '@/lib/cn';

/** A site with several kinds of cookies offers the choice among them; one with a single kind does not. */
export type CookieConsentPreferencesProps =
  | {
      /** Called when the person wants to choose among the kinds of cookies. */
      onPreferences: () => void;
      /** The text of the button after the message, such as "Cookie preferences". */
      preferencesLabel: string;
    }
  | {
      /** Called when the person wants to choose among the kinds of cookies. */
      onPreferences?: never;
      /** The text of the button after the message, such as "Cookie preferences". */
      preferencesLabel?: never;
    };

export type CookieConsentProps = Omit<ComponentProps<'section'>, 'aria-label'> &
  CookieConsentPreferencesProps & {
    /** The text of the button that accepts. */
    acceptLabel: string;
    /** What the cookies are for, in one or two sentences. */
    children: ReactNode;
    /** The name of the region, such as "Cookies". */
    label: string;
    /** Called when the person accepts. */
    onAccept: () => void;
    /** Called when the person says no. */
    onReject: () => void;
    /** The text of the button that says no. */
    rejectLabel: string;
  };

/** Asks a person about cookies. The product keeps the answer and starts to measure only after a yes. */
export function CookieConsent({
  acceptLabel,
  children,
  className,
  label,
  onAccept,
  onPreferences,
  onReject,
  preferencesLabel,
  rejectLabel,
  ...props
}: CookieConsentProps) {
  return (
    <section
      aria-label={label}
      data-cookie-consent=""
      className={cn(
        'flex flex-wrap items-center justify-between gap-4 border border-border bg-surface p-4',
        className,
      )}
      {...props}
    >
      {/* The preferences continue the message; the two buttons are the decision. */}
      <div data-cookie-message="" className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <Text asChild>
          <div>{children}</div>
        </Text>
        {preferencesLabel && onPreferences && (
          <CookiePreferences label={preferencesLabel} onOpen={onPreferences} />
        )}
      </div>
      <div data-cookie-actions="" className="flex flex-wrap-reverse gap-2">
        <Button icon={X} onClick={onReject} variant="secondary">
          {rejectLabel}
        </Button>
        <Button icon={Check} onClick={onAccept}>
          {acceptLabel}
        </Button>
      </div>
    </section>
  );
}
