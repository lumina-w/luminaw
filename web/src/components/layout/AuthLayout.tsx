import type { ReactNode } from 'react';
import { AuthPanel, LanguageToggle, Logo, ThemeToggle, pageLoaderTiming } from '@luminaw/ui';
import brandMark from '@luminaw/ui/brands/lumina-w/icon-192.png';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { LoadingPage } from '@/components/layout/LoadingPage';

interface AuthLayoutProps {
  /** Left out when the content brings its own heading, as the invitation does. */
  title?: ReactNode;
  description?: string;
  children: ReactNode;
  /** `compact` gives the password reset form a fixed width; `regular` hugs the sign-in form. */
  width?: 'regular' | 'compact';
}

export function AuthLayout({ title, description, children, width = 'regular' }: AuthLayoutProps) {
  const { t, toggleLocale } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [changingPreference, setChangingPreference] = useState(false);
  const preferenceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (preferenceTimer.current) clearTimeout(preferenceTimer.current);
    },
    [],
  );

  function changePreference(change: () => void) {
    if (preferenceTimer.current) clearTimeout(preferenceTimer.current);
    setChangingPreference(true);
    change();
    preferenceTimer.current = setTimeout(
      () => setChangingPreference(false),
      pageLoaderTiming.minimum,
    );
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-canvas px-(--w-space-4) py-(--w-space-8)">
      <LoadingPage active={changingPreference} />
      <AuthPanel
        title={title}
        description={description}
        width={width}
        header={
          <>
            <Logo brand="lumina-w" src={brandMark} product={t.productName} size="sm" />
            <div className="flex items-center gap-(--w-space-2)">
              <LanguageToggle
                {...t.topbar.targetLanguage}
                onClick={() => changePreference(toggleLocale)}
              />
              <ThemeToggle
                theme={theme}
                label={t.topbar.toggleTheme}
                onThemeChange={() => changePreference(toggleTheme)}
              />
            </div>
          </>
        }
      >
        {children}
      </AuthPanel>
    </main>
  );
}
