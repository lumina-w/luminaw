import { ArrowRight } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Field, Input, Invitation, Notice } from '@luminaw/ui';
import { Actions } from '@/components/auth/PasswordRecovery';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { LoadingPage } from '@/components/layout/LoadingPage';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { ApiError, apiRequest } from '@/lib/api';
import type { AuthState, InvitableRole } from '@/types/api';

type InvitationPreview = { email: string; role: InvitableRole; expires_at: string };

/** Public page behind an invitation link: create the account, then enrol TOTP and wait for the owner. */
export function InvitePage() {
  const { token = '' } = useParams();
  const { setAuthState } = useAuth();
  const { locale, t } = useLanguage();
  const i = t.invite;
  const navigate = useNavigate();

  const [preview, setPreview] = useState<InvitationPreview | null>(null);
  const [invalid, setInvalid] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const request = new AbortController();
    apiRequest<InvitationPreview>(`/api/v1/auth/invitations/${encodeURIComponent(token)}/`, {
      signal: request.signal,
    })
      .then((data) => {
        if (!request.signal.aborted) setPreview(data);
      })
      .catch(() => {
        if (!request.signal.aborted) setInvalid(true);
      });
    return () => request.abort();
  }, [token]);

  const canSubmit = Boolean(firstName.trim() && lastName.trim() && password.length >= 12);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const next = await apiRequest<AuthState>(
        `/api/v1/auth/invitations/${encodeURIComponent(token)}/`,
        {
          method: 'POST',
          body: JSON.stringify({ first_name: firstName, last_name: lastName, password }),
        },
      );
      setAuthState(next);
      navigate('/mfa/setup', { replace: true });
    } catch (err) {
      const messages =
        err instanceof ApiError && err.status === 400
          ? (err.payload as { password?: string[] } | undefined)?.password
          : undefined;
      if (err instanceof ApiError && err.status === 404) setInvalid(true);
      setError(messages?.join(' ') ?? i.acceptError);
    } finally {
      setSubmitting(false);
    }
  }

  if (!preview && !invalid) return <LoadingPage />;

  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long' });
  return (
    <AuthLayout>
      <Invitation
        status={invalid ? 'invalid' : 'valid'}
        title={i.title}
        facts={
          preview
            ? [
                { id: 'email', label: t.auth.email, value: preview.email },
                { id: 'role', label: t.profile.role, value: t.profile.roles[preview.role] },
                {
                  id: 'expires',
                  label: i.expires,
                  value: date.format(new Date(preview.expires_at)),
                },
              ]
            : []
        }
        unavailable={{
          title: i.invalidTitle,
          description: `${i.invalidDescription} ${i.askAgain}`,
        }}
      >
        <form onSubmit={handleSubmit} className="grid gap-(--w-space-6)">
          {error && <Notice tone="danger">{error}</Notice>}
          <div className="grid gap-(--w-space-4) sm:grid-cols-2">
            <Field label={i.firstName} placeholder={t.auth.placeholders.firstName} required>
              {(control) => (
                <Input
                  {...control}
                  name="first_name"
                  autoComplete="given-name"
                  maxLength={150}
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                />
              )}
            </Field>
            <Field label={i.lastName} placeholder={t.auth.placeholders.lastName} required>
              {(control) => (
                <Input
                  {...control}
                  name="last_name"
                  autoComplete="family-name"
                  maxLength={150}
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                />
              )}
            </Field>
          </div>
          <Field
            label={t.auth.password}
            helper={i.passwordHint}
            placeholder={t.auth.recovery.placeholders.password}
            required
          >
            {(control) => (
              <Input
                {...control}
                type="password"
                name="password"
                revealLabel={t.auth.showPassword}
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            )}
          </Field>
          <Actions>
            <Button
              type="submit"
              icon={ArrowRight}
              disabled={!canSubmit}
              disabledReason={t.common.completeFields}
              loading={submitting}
              loadingReason={i.creating}
            >
              {i.create}
            </Button>
          </Actions>
        </form>
      </Invitation>
    </AuthLayout>
  );
}
