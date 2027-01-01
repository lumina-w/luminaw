import { Send, X } from 'lucide-react';
import { Children, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  Button,
  Dialog,
  Field,
  Input,
  PasswordRecovery,
  Select,
  Text,
  Textarea,
  type RecoveryVerification,
} from '@luminaw/ui';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { ApiError, apiRequest } from '@/lib/api';
import {
  EMAIL_PATTERN,
  errorMessage,
  onlyNameCharacters,
} from '@/components/profile/profileFields';

type Reason = 'email' | 'authenticator' | 'password';
type Owner = { id: number; name: string };

/** Buttons always share one row: one sits on the right, two or more are centred. */
export function Actions({ children }: { children: ReactNode }) {
  const align = Children.count(children) > 1 ? 'justify-center' : 'justify-end';
  return <div className={`flex flex-nowrap ${align} gap-(--w-space-3)`}>{children}</div>;
}

function Title({ children }: { children: ReactNode }) {
  return (
    <Text asChild variant="heading-sm">
      <span>{children}</span>
    </Text>
  );
}

/** Seconds before a mailed code can be sent again; the code itself lives ten minutes. */
export const RESEND_SECONDS = 60;

/** The shortest password the API takes. */
const MIN_PASSWORD_LENGTH = 12;

/**
 * The library's two-step recovery in the sign-in card, against the API: a code mailed to the person
 * or one from their authenticator app proves it is them, then they choose the new password. Whoever
 * lost the email or the app asks an owner in a dialog over it. Every outcome is a toast.
 */
export function PasswordResetForm({ onBack }: { onBack: () => void }) {
  const { t } = useLanguage();
  const { notify } = useToast();
  const r = t.auth.recovery;
  const p = r.placeholders;
  const [resetToken, setResetToken] = useState('');
  const [codeSentAt, setCodeSentAt] = useState<number | null>(null);
  const [sendingCode, setSendingCode] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [saving, setSaving] = useState(false);
  const [asking, setAsking] = useState(false);

  function failure(err: unknown, fallback: string) {
    const recovery = err instanceof ApiError ? err : null;
    if (recovery?.status === 429) return r.throttled;
    if (recovery?.code === 'invalid_recovery') return r.invalid;
    if (recovery?.code === 'reset_expired') return r.expired;
    return errorMessage(err, fallback);
  }

  async function sendCode(email: string) {
    setSendingCode(true);
    try {
      await apiRequest('/api/v1/auth/password-reset/code/', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      setCodeSentAt(Date.now());
      notify('success', r.successTitle, r.codeSent);
    } catch (err) {
      notify('danger', r.errorTitle, failure(err, r.error));
    } finally {
      setSendingCode(false);
    }
  }

  async function verify({ method, email, code }: RecoveryVerification) {
    setVerifying(true);
    try {
      const answer = await apiRequest<{ reset_token: string }>(
        '/api/v1/auth/password-reset/verify/',
        { method: 'POST', body: JSON.stringify({ method, email, token: code }) },
      );
      setResetToken(answer.reset_token);
      notify('success', r.successTitle, r.verified);
    } catch (err) {
      notify('danger', r.errorTitle, failure(err, r.error));
    } finally {
      setVerifying(false);
    }
  }

  async function reset(password: string) {
    setSaving(true);
    try {
      await apiRequest('/api/v1/auth/password-reset/', {
        method: 'POST',
        body: JSON.stringify({ reset_token: resetToken, new_password: password }),
      });
      notify('success', r.successTitle, r.done);
      onBack();
    } catch (err) {
      if (err instanceof ApiError && err.code === 'reset_expired') {
        setResetToken('');
        setCodeSentAt(null);
      }
      notify('danger', r.errorTitle, failure(err, r.error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <PasswordRecovery
        labels={{
          stepVerify: r.steps.verify,
          stepPassword: r.steps.password,
          progress: (step) => r.steps.progress.replace('{step}', String(step)),
          email: t.auth.email,
          emailPlaceholder: p.email,
          method: r.method,
          methodPlaceholder: p.choose,
          methods: r.methods,
          noMethods: t.common.noOptions,
          emailFirst: r.emailFirst,
          sendCode: r.sendCode,
          sendingCode: r.sendingCode,
          resendCode: r.resendCode,
          resendIn: (time) => r.resendIn.replace('{time}', time),
          emailCode: r.emailCode,
          appCode: r.appCode,
          codePlaceholder: p.code,
          verify: r.verify,
          verifying: r.verifying,
          newPassword: r.newPassword,
          newPasswordPlaceholder: t.auth.passwordPlaceholder,
          passwordHelper: () => p.password,
          confirmPassword: r.confirmPassword,
          confirmPasswordPlaceholder: t.auth.passwordPlaceholder,
          revealPassword: t.auth.showPassword,
          save: r.submit,
          saving: r.submitting,
          fillRequired: t.common.completeFields,
          invalidEmail: t.auth.invalidEmail,
          passwordTooShort: (length) => r.tooShort.replace('{length}', String(length)),
          passwordMismatch: r.mismatch,
          lostAccess: r.askAdmin,
          cancel: r.backToSignIn,
        }}
        step={resetToken ? 'reset' : 'verify'}
        codeSentAt={codeSentAt}
        resendSeconds={RESEND_SECONDS}
        minPasswordLength={MIN_PASSWORD_LENGTH}
        sending={sendingCode}
        verifying={verifying}
        saving={saving}
        onSendCode={(email) => void sendCode(email)}
        onVerify={(answer) => void verify(answer)}
        onReset={(password) => void reset(password)}
        onLostAccess={() => setAsking(true)}
        onCancel={onBack}
      />
      <OwnerRequestDialog open={asking} onClose={() => setAsking(false)} />
    </>
  );
}

/** A request an owner of the person's choice receives as a task and an email. */
function OwnerRequestForm({ onClose }: { onClose: () => void }) {
  const { t } = useLanguage();
  const { notify } = useToast();
  const r = t.auth.recovery;
  const p = r.placeholders;
  const [owners, setOwners] = useState<Owner[] | null>(null);
  const [owner, setOwner] = useState('');
  const [reason, setReason] = useState<Reason | ''>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const request = new AbortController();
    apiRequest<Owner[]>('/api/v1/auth/recovery/owners/', { signal: request.signal })
      .then((list) => {
        if (request.signal.aborted) return;
        setOwners(list);
        if (list.length === 1) setOwner(String(list[0]!.id));
      })
      .catch(() => {
        if (request.signal.aborted) return;
        setOwners([]);
        notify('danger', r.errorTitle, r.ownersError);
      });
    return () => request.abort();
  }, [notify, r.errorTitle, r.ownersError]);

  const needsEmail = reason !== 'email';
  const complete =
    !!owner &&
    !!reason &&
    name.trim().split(/\s+/).length >= 2 &&
    (!needsEmail || EMAIL_PATTERN.test(email.trim())) &&
    !!details.trim();

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!complete || sending) return;
    setSending(true);
    try {
      await apiRequest('/api/v1/auth/recovery/requests/', {
        method: 'POST',
        body: JSON.stringify({
          owner: Number(owner),
          reason,
          name: name.trim().replace(/\s+/g, ' '),
          email: needsEmail ? email.trim() : '',
          details: details.trim(),
        }),
      });
      const chosen = owners?.find((item) => String(item.id) === owner)?.name ?? '';
      notify('success', r.successTitle, r.sent.replace('{name}', chosen));
      onClose();
    } catch (err) {
      const message =
        err instanceof ApiError && err.status === 429
          ? r.throttled
          : errorMessage(err, r.sendError);
      notify('danger', r.errorTitle, message);
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="grid gap-(--w-space-4) pt-(--w-space-4)" onSubmit={submit} noValidate>
      <Text variant="body-sm" tone="secondary">
        {owners && owners.length === 0 ? r.noOwners : r.requestDescription}
      </Text>
      <div className="grid gap-(--w-space-4) sm:grid-cols-2">
        <Field label={r.owner} required>
          {(control) => (
            <Select
              {...control}
              name="owner"
              placeholder={p.choose}
              options={(owners ?? []).map((item) => ({ value: String(item.id), label: item.name }))}
              emptyText={r.noOwners}
              value={owner}
              onValueChange={setOwner}
            />
          )}
        </Field>
        <Field label={r.reason} required>
          {(control) => (
            <Select
              {...control}
              name="reason"
              placeholder={p.choose}
              options={(['email', 'authenticator', 'password'] as const).map((value) => ({
                value,
                label: r.reasons[value],
              }))}
              emptyText={t.common.noOptions}
              value={reason}
              onValueChange={(next) => setReason(next as Reason)}
            />
          )}
        </Field>
        <Field label={r.name} placeholder={p.name} required>
          {(control) => (
            <Input
              {...control}
              name="name"
              autoComplete="name"
              maxLength={150}
              value={name}
              onChange={(event) => setName(onlyNameCharacters(event.target.value))}
            />
          )}
        </Field>
        {needsEmail && (
          <Field label={r.email} placeholder={p.email} required>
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
        )}
        <Field label={r.details} placeholder={p.details} required className="sm:col-span-2">
          {(control) => (
            <Textarea
              {...control}
              name="details"
              rows={3}
              maxLength={2000}
              value={details}
              onChange={(event) => setDetails(event.target.value)}
            />
          )}
        </Field>
      </div>
      <Actions>
        <Button type="button" variant="secondary" icon={X} onClick={onClose}>
          {r.cancel}
        </Button>
        <Button
          type="submit"
          icon={Send}
          loading={sending}
          loadingReason={r.sending}
          disabled={!complete}
          disabledReason={t.common.completeFields}
        >
          {r.send}
        </Button>
      </Actions>
    </form>
  );
}

/** The one dialog of the sign-in flow: it opens over the reset form. */
function OwnerRequestDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  return (
    <Dialog
      size="sm"
      open={open}
      title={<Title>{t.auth.recovery.requestTitle}</Title>}
      onClose={onClose}
    >
      {open && <OwnerRequestForm onClose={onClose} />}
    </Dialog>
  );
}
