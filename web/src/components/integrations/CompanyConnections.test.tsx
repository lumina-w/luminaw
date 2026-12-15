import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';
import { CompanyConnections } from '@/components/integrations/CompanyConnections';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { requestNow } from '@/lib/api';

vi.mock('@/lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/api')>()),
  requestNow: vi.fn(),
}));

const connection = {
  id: 4,
  provider: 'gmail',
  account_email: 'company@example.com',
  drive_folder_id: '',
  authorized: true,
  paused: false,
  status: 'connected',
  last_synced_at: null,
  stale: true,
  sync_error: '',
  updated_at: '2026-12-12T10:00:00Z',
};

beforeEach(() => {
  localStorage.setItem('luminaw_os_lang', 'en');
  localStorage.setItem('luminaw_os_theme', 'light');
  vi.mocked(requestNow).mockReset();
});

it('pauses a connected mailbox using the latest version and an online request', async () => {
  vi.mocked(requestNow)
    .mockResolvedValueOnce([connection])
    .mockResolvedValueOnce({ ...connection, paused: true, status: 'paused' });

  render(
    <ThemeProvider>
      <LanguageProvider>
        <CompanyConnections />
      </LanguageProvider>
    </ThemeProvider>,
  );

  const pause = await screen.findByRole('button', { name: 'Pause' });
  await userEvent.click(pause);
  expect(vi.mocked(requestNow)).toHaveBeenLastCalledWith(
    '/api/v1/commercial/company-connections/4/',
    expect.objectContaining({
      body: JSON.stringify({ paused: true }),
      headers: { 'X-Base-Version': connection.updated_at },
      method: 'PATCH',
    }),
  );
  expect(await screen.findByRole('button', { name: 'Resume' })).toBeInTheDocument();
  expect(
    within(screen.getByRole('region', { name: 'Company connections' })).getByText('Paused'),
  ).toBeInTheDocument();
});
