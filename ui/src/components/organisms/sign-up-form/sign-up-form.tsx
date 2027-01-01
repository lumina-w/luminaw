'use client';

import { UserPlus } from 'lucide-react';
import { type ComponentProps, type SubmitEvent, type ReactNode, useState } from 'react';
import { Button } from '@/components/atoms/button';
import { Checkbox } from '@/components/atoms/checkbox';
import { Input } from '@/components/atoms/input';
import { Field } from '@/components/molecules/field/field';
import { isEmail } from '@/lib/auth';
import { authAction, authActions, authForm, authGrid } from '@/lib/auth-layout';
import { cn } from '@/lib/cn';
import {
  SocialSignIn,
  type SocialProvider,
  type SocialSignInLabels,
} from '@/components/organisms/social-sign-in/social-sign-in';

export interface SignUpFormLabels {
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  password: string;
  passwordPlaceholder: string;
  /** Under the password: the rule it must meet ("At least 12 characters"). */
  passwordHelper: (minLength: number) => string;
  confirmPassword: string;
  confirmPasswordPlaceholder: string;
  revealPassword: string;
  submit: string;
  pending: string;
  /** Why submit waits: a required field is empty or the terms are unticked. */
  fillRequired: string;
  invalidEmail: string;
  passwordTooShort: (minLength: number) => string;
  passwordMismatch: string;
  /** Tertiary button back to sign in; shown with `onSignIn`. */
  signIn?: string;
}

export interface SignUpValues {
  name: string;
  email: string;
  password: string;
}

export interface SignUpFormProps extends Omit<ComponentProps<'form'>, 'children' | 'onSubmit'> {
  /** Every text, in the language of the product. */
  labels: SignUpFormLabels;
  /** Optional identity providers above the form, icon buttons in equal columns. */
  providers?: readonly SocialProvider[];
  /** Accessible names and divider text of the providers; required with `providers`. */
  socialLabels?: SocialSignInLabels;
  /** Called with the provider the person chose. */
  onProvider?: (provider: SocialProvider) => void;
  /** The product reports the outcome in a toast, outside the form. */
  onSubmit: (values: SignUpValues) => void;
  /** Shortest password accepted; keep it equal to the auth server's own rule. */
  minPasswordLength?: number;
  /** Text of a required consent checkbox, with its links ("I accept the terms"). */
  terms?: ReactNode;
  /** The answer is on its way: the main button spins and does nothing. */
  pending?: boolean;
  /** Goes back to the sign-in; shown with `labels.signIn`. */
  onSignIn?: () => void;
}

/**
 * Name and email, then the password typed twice, in two columns (one below the small
 * breakpoint), the consent the product asks for, and the buttons stacked at full width.
 */
export function SignUpForm({
  labels,
  onSubmit,
  minPasswordLength = 12,
  terms,
  pending = false,
  onSignIn,
  providers = [],
  socialLabels,
  onProvider,
  className,
  ...props
}: SignUpFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [checked, setChecked] = useState(false);

  const filled = Boolean(
    name.trim() && email.trim() && password && confirm && (!terms || accepted),
  );
  const errors = {
    email: !isEmail(email) ? labels.invalidEmail : undefined,
    password:
      password.length < minPasswordLength ? labels.passwordTooShort(minPasswordLength) : undefined,
    confirm: confirm !== password ? labels.passwordMismatch : undefined,
  };
  const shown = (key: keyof typeof errors) => (checked ? errors[key] : undefined);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!filled || pending) return;
    setChecked(true);
    if (Object.values(errors).some(Boolean)) return;
    onSubmit({ name: name.trim(), email: email.trim(), password });
  }

  return (
    <form {...props} className={cn(authForm, '@container', className)} noValidate onSubmit={submit}>
      {onProvider && socialLabels && (
        <SocialSignIn
          providers={providers}
          labels={socialLabels}
          onProvider={onProvider}
          busy={pending ? labels.pending : undefined}
        />
      )}
      <div className={authGrid}>
        <Field label={labels.name} placeholder={labels.namePlaceholder} required>
          {(control) => (
            <Input
              {...control}
              name="name"
              autoComplete="name"
              maxLength={150}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          )}
        </Field>
        <Field
          label={labels.email}
          placeholder={labels.emailPlaceholder}
          error={shown('email')}
          required
        >
          {(control) => (
            <Input
              {...control}
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              value={email}
              onChange={(event) => setEmail(event.target.value.replace(/\s/g, ''))}
            />
          )}
        </Field>
        <Field
          label={labels.password}
          placeholder={labels.passwordPlaceholder}
          helper={labels.passwordHelper(minPasswordLength)}
          error={shown('password')}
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
          error={shown('confirm')}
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
        {terms && (
          <div className="@md:col-span-full">
            <Checkbox
              name="terms"
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
            >
              {terms}
            </Checkbox>
          </div>
        )}
      </div>
      <div className={authActions}>
        {onSignIn && labels.signIn && (
          <Button className={authAction} type="button" variant="ghost" onClick={onSignIn}>
            {labels.signIn}
          </Button>
        )}
        <Button
          className={authAction}
          type="submit"
          icon={UserPlus}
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
