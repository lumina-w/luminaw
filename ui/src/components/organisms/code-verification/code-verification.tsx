'use client';

import { RefreshCw, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent, type FormHTMLAttributes, type Ref } from 'react';
import { Button } from '@/components/atoms/button';
import { Input } from '@/components/atoms/input';
import { Field } from '@/components/molecules/field/field';
import { clock, CODE_LENGTH, codeDigits, isCode } from '@/lib/auth';
import { cn } from '@/lib/cn';
import { useSecondsUntil } from '@/lib/use-seconds-until';

export interface CodeVerificationLabels {
  /** Names where the code comes from ("Code from your authenticator app"). */
  code: string;
  codePlaceholder: string;
  submit: string;
  pending: string;
  /** Why submit waits: the code is not complete yet ("Enter the 6 digits"). */
  fillRequired: string;
  /** Asks for a new code; shown with `onResend`. */
  resend?: string;
  resending?: string;
  /** Why resend is locked, with the time left as m:ss ("Resend in 0:42"). */
  resendIn?: (time: string) => string;
  /** Another way to prove it is the person ("Use another method"); shown with `onAlternative`. */
  alternative?: string;
}

export interface CodeVerificationProps extends Omit<
  FormHTMLAttributes<HTMLFormElement>,
  'children' | 'onSubmit'
> {
  /** Accepts letters as well as digits, with the full keyboard on a phone: recovery codes. */
  alphanumeric?: boolean;
  /** Extra classes for layout; never a colour or a size. */
  className?: string;
  /** Every text of the form, in the language of the product. */
  labels: CodeVerificationLabels;
  /** How many characters the code has, without spaces or dashes. */
  length?: number;
  /** The product reports the outcome in a toast, outside the form. */
  onSubmit: (code: string) => void;
  /** The code is being checked: the submit button spins and does nothing. */
  pending?: boolean;
  /** Mailed or texted codes: asks for another one. Authenticator codes need no resend. */
  onResend?: () => void;
  /** A new code is being sent: the resend button spins and does nothing. */
  resending?: boolean;
  /** When resend unlocks, in epoch milliseconds; null or past means now. */
  resendAvailableAt?: number | null;
  /** Goes to another way to prove it is the person; shown with `labels.alternative`. */
  onAlternative?: () => void;
  /** The form element. */
  ref?: Ref<HTMLFormElement>;
}

/** A long label wraps instead of widening the card on a phone. */
const actionClasses =
  'h-auto min-h-touch max-w-full py-(--w-inset-xs) text-center whitespace-normal';

/**
 * One verification code, six digits unless `length` and `alphanumeric` say otherwise: the second
 * step of a sign-in, an email confirmation, a recovery code or the last step of linking an
 * authenticator app. The input and its submit button share a row (stacked below the
 * small breakpoint); resend (secondary) and the alternative (ghost) follow at full width.
 * Pasted spaces and dashes are dropped as the person types.
 */
export function CodeVerification({
  alphanumeric = false,
  className,
  labels,
  length = CODE_LENGTH,
  onSubmit,
  pending = false,
  onResend,
  resending = false,
  resendAvailableAt = null,
  onAlternative,
  ...props
}: CodeVerificationProps) {
  const format = { length, alphanumeric };
  const [code, setCode] = useState('');
  const secondsLeft = useSecondsUntil(resendAvailableAt);
  const resendLocked = secondsLeft > 0;
  const resendLabel =
    resendLocked && labels.resendIn ? labels.resendIn(clock(secondsLeft)) : (labels.resend ?? '');
  const filled = isCode(code, format);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!filled || pending) return;
    onSubmit(code);
  }

  const resend = onResend && labels.resend;
  const alternative = onAlternative && labels.alternative;

  return (
    <form
      {...props}
      className={cn('flex flex-col gap-(--w-gap-2xl)', className)}
      noValidate
      onSubmit={submit}
    >
      {/* The label, control and message rows are shared, so the button stays level with the input. */}
      <div className="grid gap-(--w-gap-lg) sm:grid-cols-2 sm:grid-rows-[auto_auto_auto] sm:gap-y-(--w-gap-xs) sm:[&>:last-child]:col-start-2 sm:[&>:last-child]:row-start-2">
        <Field
          className="sm:row-span-3 sm:grid-rows-subgrid"
          label={labels.code}
          placeholder={labels.codePlaceholder}
          required
        >
          {(control) => (
            <Input
              {...control}
              name="code"
              inputMode={alphanumeric ? 'text' : 'numeric'}
              // A recovery code is read from paper or a file, never filled in from a message.
              autoComplete={alphanumeric ? 'off' : 'one-time-code'}
              autoCapitalize="none"
              spellCheck={false}
              className="min-w-0 tracking-(--w-font-code-entry-letter-spacing) tabular-nums"
              value={code}
              onChange={(event) => setCode(codeDigits(event.target.value, format))}
            />
          )}
        </Field>
        <Button
          type="submit"
          className="w-full"
          icon={ShieldCheck}
          loading={pending}
          loadingReason={labels.pending}
          disabled={!filled}
          disabledReason={labels.fillRequired}
        >
          {labels.submit}
        </Button>
      </div>
      {(resend || alternative) && (
        <div className="flex flex-wrap-reverse items-center justify-end gap-(--w-gap-md)">
          {alternative && (
            <Button type="button" className={actionClasses} variant="ghost" onClick={onAlternative}>
              {labels.alternative}
            </Button>
          )}
          {resend && (
            <Button
              type="button"
              className={actionClasses}
              variant="secondary"
              icon={RefreshCw}
              loading={resending}
              loadingReason={labels.resending ?? resendLabel}
              disabled={resendLocked}
              disabledReason={resendLabel}
              onClick={onResend}
            >
              {resendLabel}
            </Button>
          )}
        </div>
      )}
    </form>
  );
}
