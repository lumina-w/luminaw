import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, CodeVerification } from '@luminaw/ui';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { ApiError, apiRequest } from '@/lib/api';
import type { AuthState } from '@/types/api';

export function MfaVerifyPage() {
  const { logout, setAuthState } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { notify } = useToast();

  const [submitting, setSubmitting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch {
      notify('danger', t.profile.signOutError);
    } finally {
      setSigningOut(false);
    }
  }

  async function verify(token: string) {
    setSubmitting(true);
    try {
      const next = await apiRequest<AuthState>('/api/v1/auth/mfa/verify/', {
        method: 'POST',
        body: JSON.stringify({ token }),
      });
      setAuthState(next);
      navigate('/', { replace: true });
    } catch (err) {
      const reason = err instanceof ApiError && err.status === 400 ? 'invalidCode' : 'verifyError';
      notify('danger', t.auth.recovery.errorTitle, t.auth[reason]);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout title={t.auth.mfaVerifyTitle} description={t.auth.mfaVerifySubtitle}>
      <CodeVerification
        labels={{
          code: t.auth.codeLabel,
          codePlaceholder: t.auth.recovery.placeholders.code,
          submit: t.auth.verify,
          pending: t.auth.verifying,
          fillRequired: t.common.completeCode,
        }}
        pending={submitting}
        onSubmit={(code) => void verify(code)}
      />
      <Button
        type="button"
        variant="ghost"
        className="justify-self-start"
        loading={signingOut}
        loadingReason={t.profile.signingOut}
        onClick={handleSignOut}
      >
        {t.nav.signOut}
      </Button>
    </AuthLayout>
  );
}
