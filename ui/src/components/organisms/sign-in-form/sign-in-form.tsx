'use client';

import { ArrowRight, UserPlus } from 'lucide-react';
import { type ComponentProps, type SubmitEvent, useState } from 'react';
import { Button } from '@/components/atoms/button';
import { Input } from '@/components/atoms/input';
import { Field } from '@/components/molecules/field/field';
import { isEmail } from '@/lib/auth';
import { authAction, authActions, authFields, authForm } from '@/lib/auth-layout';
import { cn } from '@/lib/cn';
import {
  SocialSignIn,
  type SocialProvider,
  type SocialSignInLabels,
} from '@/components/organisms/social-sign-in/social-sign-in';

export interface SignInFormLabels {
  email: string;
  emailPlaceholder: string;
  password: string;
  passwordPlaceholder: string;
  /** Accessible name of the show password toggle. */
  revealPassword: string;
  submit: string;
  /** Names the state while signing in ("Signing in"). */
  pending: string;
  /** Why submit waits: a required field is still empty ("Fill in every required field"). */
  fillRequired: string;
  invalidEmail: string;
  /** Secondary button to the sign-up flow; shown with `onCreateAccount`. */
  createAccount?: string;
  /** Tertiary button to the password recovery flow; shown with `onForgotPassword`. */
  forgotPassword?: string;
}

export interface SignInValues {
  email: string;
  password: string;
}

export interface SignInFormProps extends Omit<ComponentProps<'form'>, 'children' | 'onSubmit'> {
  /** Every text, in the language of the product. */
  labels: SignInFormLabels;
  /** Optional identity providers above the form, icon buttons in equal columns. */
  providers?: readonly SocialProvider[];
  /** Accessible names and divider text of the providers; required with `providers`. */
  socialLabels?: SocialSignInLabels;
  /** Called with the provider the person chose. */
  onProvider?: (provider: SocialProvider) => void;
  /** The product reports the outcome in a toast, outside the form. */
  onSubmit: (values: SignInValues) => void;
  /** The answer is on its way: the main button spins and does nothing. */
  pending?: boolean;
  /** The email already written, when the product knows it. */
  defaultEmail?: string;
  /** Goes to the form that creates an account; shown with `labels.createAccount`. */
  onCreateAccount?: () => void;
  /** Goes to the recovery of the password; shown with `labels.forgotPassword`. */
  onForgotPassword?: () => void;
}

/**
 * Email and password in one column, then the buttons stacked at full width: sign in (primary),
 * create an account (secondary) and forgot password (ghost).
 */
export function SignInForm({
  labels,
  onSubmit,
  pending = false,
  providers = [],
  socialLabels,
  onProvider,
  defaultEmail = '',
  onCreateAccount,
  onForgotPassword,
  className,
  ...props
}: SignInFormProps) {
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('');
  const [checked, setChecked] = useState(false);

  const filled = Boolean(email.trim() && password);
  const emailError = checked && !isEmail(email) ? labels.invalidEmail : undefined;

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!filled || pending) return;
    setChecked(true);
    if (!isEmail(email)) return;
    onSubmit({ email: email.trim(), password });
  }

  return (
    <form {...props} className={cn(authForm, className)} noValidate onSubmit={submit}>
      {onProvider && socialLabels && (
        <SocialSignIn
          providers={providers}
          labels={socialLabels}
          onProvider={onProvider}
          busy={pending ? labels.pending : undefined}
        />
      )}
      <div className={authFields}>
        <Field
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
              onChange={(event) => setEmail(event.target.value.replace(/\s/g, ''))}
            />
          )}
        </Field>
        <Field label={labels.password} placeholder={labels.passwordPlaceholder} required>
          {(control) => (
            <Input
              {...control}
              type="password"
              name="password"
              autoComplete="current-password"
              revealLabel={labels.revealPassword}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          )}
        </Field>
      </div>
      <div className={authActions}>
        {onForgotPassword && labels.forgotPassword && (
          <Button className={authAction} type="button" variant="ghost" onClick={onForgotPassword}>
            {labels.forgotPassword}
          </Button>
        )}
        {onCreateAccount && labels.createAccount && (
          <Button
            className={authAction}
            type="button"
            variant="secondary"
            icon={UserPlus}
            onClick={onCreateAccount}
          >
            {labels.createAccount}
          </Button>
        )}
        <Button
          className={authAction}
          type="submit"
          icon={ArrowRight}
          loading={pending}
          loadingReason={labels.pending}
          disabled={!filled}
          disabledReason={labels.fillRequired}
        >
          {labels.submit}
        </Button>
      </div>
    </form>
  );
}
