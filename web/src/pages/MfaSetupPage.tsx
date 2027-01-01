import { LoadingPage } from '@/components/layout/LoadingPage';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Notice, TwoFactorSetup } from '@luminaw/ui';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { ApiError, apiRequest } from '@/lib/api';
import type { AuthState, MfaSetupPayload } from '@/types/api';

export function MfaSetupPage() {
  const { setAuthState } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { notify } = useToast();

  const [setup, setSetup] = useState<MfaSetupPayload | null>(null);
  const [setupFailed, setSetupFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest<MfaSetupPayload>('/api/v1/auth/mfa/setup/')
      .then((data) => {
        if (active) setSetup(data);
      })
      .catch(() => {
        if (active) setSetupFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  async function verify(token: string) {
    setSubmitting(true);
    try {
      const next = await apiRequest<AuthState>('/api/v1/auth/mfa/setup/', {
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
    <AuthLayout title={t.auth.mfaSetupTitle}>
      {setup ? (
        <TwoFactorSetup
          labels={{
            scan: t.auth.mfaSetupSubtitle,
            qrAlt: t.auth.mfaQrAlt,
            manualEntry: t.auth.mfaManualKey,
            copySecret: t.auth.mfaCopyKey,
            copied: t.auth.mfaKeyCopied,
            code: t.auth.codeLabel,
            codePlaceholder: t.auth.recovery.placeholders.code,
            submit: t.auth.verify,
            pending: t.auth.verifying,
            fillRequired: t.common.completeCode,
          }}
          qrCode={`data:image/svg+xml,${encodeURIComponent(setup.qr_svg)}`}
          secret={setup.secret}
          pending={submitting}
          onSubmit={(code) => void verify(code)}
        />
      ) : setupFailed ? (
        <Notice tone="danger">{t.auth.mfaSetupError}</Notice>
      ) : (
        <LoadingPage />
      )}
    </AuthLayout>
  );
}
