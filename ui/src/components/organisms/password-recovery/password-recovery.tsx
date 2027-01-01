'use client';

import { Check, Send, ShieldCheck, User } from 'lucide-react';
import { type ComponentProps, type SubmitEvent, useState } from 'react';
import { Button } from '@/components/atoms/button';
import { Input } from '@/components/atoms/input';
import { Select } from '@/components/atoms/select';
import { Field } from '@/components/molecules/field/field';
import { Stepper } from '@/components/molecules/stepper/stepper';
import { clock, codeDigits, isCode, isEmail } from '@/lib/auth';
import {
  authAction,
  authActions,
  authCode,
  authFields,
  authForm,
  authGrid,
  authInlineContained,
  authInlineContainedField,
} from '@/lib/auth-layout';
import { cn } from '@/lib/cn';
import { Reveal } from '@/lib/reveal';
import { useSecondsUntil } from '@/lib/use-seconds-until';

/** How the person proves it is them: a code mailed to them or one from their app. */
export type RecoveryMethod = 'email' | 'authenticator';

export interface PasswordRecoveryLabels {
  stepVerify: string;
  stepPassword: string;
  /** Accessible name of the step bar ("Step 1 of 2"). */
  progress: (step: number, total: number) => string;
  email: string;
  emailPlaceholder: string;
  method: string;
  methodPlaceholder: string;
  methods: Record<RecoveryMethod, string>;
  /** Text of the method menu when it has nothing to offer. */
  noMethods: string;
  /** Why the method waits ("Write your email first"). */
  emailFirst: string;
  sendCode: string;
  sendingCode: string;
  resendCode: string;
  resendIn: (time: string) => string;
  emailCode: string;
  appCode: string;
  codePlaceholder: string;
  verify: string;
  verifying: string;
  newPassword: string;
  newPasswordPlaceholder: string;
  passwordHelper: (minLength: number) => string;
  confirmPassword: string;
  confirmPasswordPlaceholder: string;
  revealPassword: string;
  save: string;
  saving: string;
  /** Why a button waits: a required field is still empty. */
  fillRequired: string;
  invalidEmail: string;
  passwordTooShort: (minLength: number) => string;
  passwordMismatch: string;
  /** Secondary button for whoever lost the email or the app; shown with `onLostAccess`. */
  lostAccess?: string;
  /** Tertiary button back to sign in; shown with `onCancel`. */
  cancel?: string;
}

export interface RecoveryVerification {
  email: string;
  method: RecoveryMethod;
  code: string;
}

export interface PasswordRecoveryProps extends Omit<
  ComponentProps<'form'>,
  'children' | 'onReset' | 'onSubmit'
> {
  /** Every text, in the language of the product. */
  labels: PasswordRecoveryLabels;
  /** `verify` proves it is the person; once the product checked the code, `reset` sets the password. */
  step: 'verify' | 'reset';
  /** Methods offered, in order. With one, the menu is left out. */
  methods?: RecoveryMethod[];
  /** When the last email code was sent (epoch milliseconds); null until one is sent. */
  codeSentAt?: number | null;
  /** Seconds before another email code can be asked for. */
  resendSeconds?: number;
  /** Shortest password accepted; keep it equal to the rule of the server. */
  minPasswordLength?: number;
  /** A code is being sent. */
  sending?: boolean;
  /** The code is being checked. */
  verifying?: boolean;
  /** The password is being saved. */
  saving?: boolean;
  /** The product reports every outcome in a toast, outside the form. */
  onSendCode: (email: string) => void;
  /** Called with the email, the method and the code. */
  onVerify: (verification: RecoveryVerification) => void;
  /** Called with the new password. */
  onReset: (password: string) => void;
  /** Goes to the way out for who lost everything; shown with `labels.lostAccess`. */
  onLostAccess?: () => void;
  /** Goes back to the sign-in; shown with `labels.cancel`. */
  onCancel?: () => void;
}

/**
 * Two steps in one card, shown by a Stepper. Step one: the email and the method side by side,
 * then the code with its verify button (an email code is sent first and resend waits
 * `resendSeconds`). Step two, once the product verified the code: the new password, typed
 * twice. Blocks open and close with an eased height and opacity transition.
 */
export function PasswordRecovery({
  labels,
  step,
  methods = ['email', 'authenticator'],
  codeSentAt = null,
  resendSeconds = 60,
  minPasswordLength = 12,
  sending = false,
  verifying = false,
  saving = false,
  onSendCode,
  onVerify,
  onReset,
  onLostAccess,
  onCancel,
  className,
  ...props
}: PasswordRecoveryProps) {
  const [email, setEmail] = useState('');
  const [chosen, setChosen] = useState<RecoveryMethod | ''>(
    methods.length === 1 ? methods[0]! : '',
  );
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [sent, setSent] = useState<{ email: string; after: number | null } | null>(null);
  const [checkedEmail, setCheckedEmail] = useState(false);
  const [checkedReset, setCheckedReset] = useState(false);
  const secondsLeft = useSecondsUntil(
    codeSentAt === null ? null : codeSentAt + resendSeconds * 1000,
  );

  const validEmail = isEmail(email);
  // A code belongs to the email it went to: another email starts over.
  const codeSent =
    chosen === 'email' &&
    codeSentAt !== null &&
    (sent === null || (sent.email === email.trim() && sent.after !== codeSentAt));
  const showCode = chosen === 'authenticator' || codeSent;
  const current = step === 'reset' ? 2 : 1;
  const emailError = checkedEmail && !validEmail ? labels.invalidEmail : undefined;
  const canSend = Boolean(email.trim() && chosen);
  const canVerify = Boolean(email.trim() && chosen && isCode(code));
  const resetFilled = Boolean(password && confirm);
  const resetErrors = {
    password:
      password.length < minPasswordLength ? labels.passwordTooShort(minPasswordLength) : undefined,
    confirm: confirm !== password ? labels.passwordMismatch : undefined,
  };

  function sendCode() {
    if (!canSend || sending) return;
    setCheckedEmail(true);
    if (!validEmail) return;
    setCode('');
    setSent({ email: email.trim(), after: codeSent ? null : codeSentAt });
    onSendCode(email.trim());
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 'verify') {
      if (!showCode) {
        sendCode();
        return;
      }
      if (!canVerify || verifying || !chosen) return;
      setCheckedEmail(true);
      if (!validEmail) return;
      onVerify({ email: email.trim(), method: chosen, code });
      return;
    }
    if (!resetFilled || saving) return;
    setCheckedReset(true);
    if (Object.values(resetErrors).some(Boolean)) return;
    onReset(password);
  }

  const resendLabel = secondsLeft > 0 ? labels.resendIn(clock(secondsLeft)) : labels.resendCode;
  const methodLock = validEmail ? {} : { disabled: true, disabledReason: labels.emailFirst };
  const lostAccess = onLostAccess && labels.lostAccess && step === 'verify';
  const cancel = onCancel && labels.cancel;

  return (
    <form {...props} className={cn(authForm, '@container', className)} noValidate onSubmit={submit}>
      <Stepper
        current={current}
        steps={[{ label: labels.stepVerify }, { label: labels.stepPassword }]}
        progressLabel={labels.progress(current, 2)}
      />

      <Reveal closedClassName="-mt-(--w-gap-2xl)" open={step === 'verify'}>
        <div className={authFields}>
          <div className={authGrid}>
            <Field
              className={methods.length > 1 ? undefined : '@md:col-span-full'}
              label={labels.email}
              placeholder={labels.emailPlaceholder}
              error={emailError}
              required
            >
              {(control) => (
                <Input
                  {...control}
                  type="email"
                  name="email"
                  autoComplete="username"
                  maxLength={254}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value.replace(/\s/g, ''));
                    setCode('');
                  }}
                />
              )}
            </Field>
            {methods.length > 1 && (
              <Field label={labels.method} required>
                {(control) => (
                  <Select
                    {...control}
                    {...methodLock}
                    name="method"
                    placeholder={labels.methodPlaceholder}
                    emptyText={labels.noMethods}
                    options={methods.map((value) => ({ value, label: labels.methods[value] }))}
                    value={chosen}
                    onValueChange={(value) => {
                      setChosen(value as RecoveryMethod);
                      setCode('');
                    }}
                  />
                )}
              </Field>
            )}
          </div>
          <Reveal closedClassName="-mt-(--w-gap-lg)" open={chosen === 'email' && !codeSent}>
            <div className={authActions}>
              <Button
                className={authAction}
                type="button"
                icon={Send}
                loading={sending}
                loadingReason={labels.sendingCode}
                disabled={!canSend}
                disabledReason={labels.fillRequired}
                onClick={sendCode}
              >
                {labels.sendCode}
              </Button>
            </div>
          </Reveal>
          <Reveal closedClassName="-mt-(--w-gap-lg)" open={showCode}>
            <div className={authFields}>
              <div className={authInlineContained}>
                <Field
                  className={authInlineContainedField}
                  label={chosen === 'authenticator' ? labels.appCode : labels.emailCode}
                  placeholder={labels.codePlaceholder}
                  required
                >
                  {(control) => (
                    <Input
                      {...control}
                      name="code"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      className={authCode}
                      value={code}
                      onChange={(event) => setCode(codeDigits(event.target.value))}
                    />
                  )}
                </Field>
                <Button
                  className="w-full"
                  type="submit"
                  icon={ShieldCheck}
                  loading={verifying}
                  loadingReason={labels.verifying}
                  disabled={!canVerify}
                  disabledReason={labels.fillRequired}
                >
                  {labels.verify}
                </Button>
              </div>
              {codeSent && (
                <div className={authActions}>
                  <Button
                    className={authAction}
                    type="button"
                    variant="ghost"
                    loading={sending}
                    loadingReason={labels.sendingCode}
                    disabled={secondsLeft > 0}
                    disabledReason={resendLabel}
                    onClick={sendCode}
                  >
                    {resendLabel}
                  </Button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </Reveal>

      <Reveal closedClassName="-mt-(--w-gap-2xl)" open={step === 'reset'}>
        <div className={authFields}>
          <div className={authGrid}>
            <Field
              label={labels.newPassword}
              placeholder={labels.newPasswordPlaceholder}
              helper={labels.passwordHelper(minPasswordLength)}
              error={checkedReset ? resetErrors.password : undefined}
              required
            >
              {(control) => (
                <Input
                  {...control}
                  type="password"
                  name="new-password"
                  autoComplete="new-password"
                  revealLabel={labels.revealPassword}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              )}
            </Field>
            <Field
              label={labels.confirmPassword}
              placeholder={labels.confirmPasswordPlaceholder}
              error={checkedReset ? resetErrors.confirm : undefined}
              required
            >
              {(control) => (
                <Input
                  {...control}
                  type="password"
                  name="confirm-password"
                  autoComplete="new-password"
                  revealLabel={labels.revealPassword}
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                />
              )}
            </Field>
          </div>
          <div className={authActions}>
            <Button
              className={authAction}
              type="submit"
              icon={Check}
              loading={saving}
              loadingReason={labels.saving}
              disabled={!resetFilled}
              disabledReason={labels.fillRequired}
            >
              {labels.save}
            </Button>
          </div>
        </div>
      </Reveal>

      {(lostAccess || cancel) && (
        <div className={authActions}>
          {cancel && (
            <Button className={authAction} type="button" variant="ghost" onClick={onCancel}>
              {labels.cancel}
            </Button>
          )}
          {lostAccess && (
            <Button
              className={authAction}
              type="button"
              variant="secondary"
              icon={User}
              onClick={onLostAccess}
            >
              {labels.lostAccess}
            </Button>
          )}
        </div>
      )}
    </form>
  );
}
