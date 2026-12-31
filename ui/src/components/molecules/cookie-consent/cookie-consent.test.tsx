import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CookieConsent } from '@/components/molecules/cookie-consent';

const texts = { acceptLabel: 'Accept', label: 'Cookies', rejectLabel: 'Reject' };

describe('CookieConsent', () => {
  it('is a named region whose two answers weigh the same (WCAG 1.3.1, 2.4.3)', async () => {
    const onAccept = vi.fn();
    const onReject = vi.fn();
    const onPreferences = vi.fn();
    render(
      <CookieConsent
        {...texts}
        className="mt-2"
        onAccept={onAccept}
        onPreferences={onPreferences}
        onReject={onReject}
        preferencesLabel="Preferences"
      >
        We count visits.
      </CookieConsent>,
    );
    const region = screen.getByRole('region', { name: 'Cookies' });
    expect(region).toHaveClass('mt-2');
    expect(region.querySelector('[data-cookie-message]')).toHaveTextContent(
      'We count visits.Preferences',
    );
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Preferences' })).toHaveFocus();
    await userEvent.keyboard('{Enter}{Tab}');
    expect(onPreferences).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Reject' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onReject).toHaveBeenCalledOnce();
    expect(onAccept).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Accept' }));
    expect(onAccept).toHaveBeenCalledOnce();
  });

  it('has only the two answers without preferences', () => {
    render(
      <CookieConsent {...texts} onAccept={() => undefined} onReject={() => undefined}>
        We count visits.
      </CookieConsent>,
    );
    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual([
      'Reject',
      'Accept',
    ]);
  });
});
