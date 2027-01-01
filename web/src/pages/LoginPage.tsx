import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignInForm, type SignInValues } from '@luminaw/ui';
import { PasswordResetForm } from '@/components/auth/PasswordRecovery';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { LoadingPage } from '@/components/layout/LoadingPage';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { ApiError } from '@/lib/api';

export function LoginPage() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { notify } = useToast();

  const [submitting, setSubmitting] = useState(false);
  const [view, setView] = useState<'signIn' | 'reset'>('signIn');

  async function signIn({ email, password }: SignInValues) {
    setSubmitting(true);
    try {
      const next = await login(email, password);
      if (next.mfa_verified) {
        navigate('/', { replace: true });
      } else if (next.mfa_enrolled) {
        navigate('/mfa/verify', { replace: true });
      } else {
        navigate('/mfa/setup', { replace: true });
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 429) {
        notify('warning', t.auth.signInFailedTitle, t.auth.signInLocked);
      } else if (err instanceof ApiError && err.status === 400) {
        notify('danger', t.auth.signInFailedTitle, t.auth.invalidCredentials);
      } else {
        notify('danger', t.auth.signInFailedTitle, t.auth.signInError);
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (view === 'reset') {
    return (
      <AuthLayout
        title={t.auth.recovery.title}
        description={t.auth.recovery.description}
        width="compact"
      >
        <PasswordResetForm onBack={() => setView('signIn')} />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={
        <>
          {t.auth.signInTitle.replace(/ OS$/, '')} <span className="w-tone--accent">OS</span>
        </>
      }
      description={t.auth.signInSubtitle}
    >
      {submitting && <LoadingPage />}
      <SignInForm
        labels={{
          email: t.auth.email,
          emailPlaceholder: t.auth.recovery.placeholders.email,
          password: t.auth.password,
          passwordPlaceholder: t.auth.passwordPlaceholder,
          revealPassword: t.auth.showPassword,
          submit: t.auth.signIn,
          pending: t.auth.signingIn,
          fillRequired: t.common.completeFields,
          invalidEmail: t.auth.invalidEmail,
          forgotPassword: t.auth.forgotPassword,
        }}
        pending={submitting}
        onSubmit={(values) => void signIn(values)}
        onForgotPassword={() => setView('reset')}
      />
    </AuthLayout>
  );
}
