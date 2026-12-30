import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';
import { CommercialInboxButton } from '@/components/clients/CommercialInbox';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { requestNow } from '@/lib/api';

vi.mock('@/lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/api')>()),
  requestNow: vi.fn(),
}));

const row = {
  id: '1',
  channel: 'web',
  title: 'Website inquiry',
  contact: 'visitor@example.com',
  at: '2026-01-01T08:00:00Z',
  lead_id: 1,
  url: '',
  account: '',
  opted_out: false,
  handoff: false,
  stage: 'new',
  interest: '',
  owner: '',
  next_action: '',
  senders: [],
};

beforeEach(() => {
  localStorage.setItem('luminaw_os_lang', 'en');
  localStorage.setItem('luminaw_os_theme', 'light');
  vi.mocked(requestNow).mockReset();
});

it('shows web, Gmail and opted-out WhatsApp without adopting an ambiguous email', async () => {
  vi.mocked(requestNow)
    .mockResolvedValueOnce({
      gmail_status: 'connected',
      rows: [
        row,
        {
          ...row,
          id: 'thread-1',
          channel: 'gmail',
          title: 'Prospect inquiry',
          contact: '',
          stage: '',
          lead_id: null,
          url: 'https://mail.google.com/mail/u/shared@example.com/#all/thread-1',
          account: 'shared@example.com',
          senders: [
            {
              email: 'prospect@example.com',
              name: 'Prospect',
              leads: [
                { id: 4, title: 'One' },
                { id: 5, title: 'Two' },
              ],
            },
          ],
        },
        {
          ...row,
          id: '3',
          channel: 'whatsapp',
          title: 'WhatsApp inquiry',
          contact: '',
          stage: '',
          opted_out: true,
          handoff: true,
        },
      ],
    })
    .mockResolvedValueOnce([])
    .mockResolvedValueOnce([]);

  render(
    <ThemeProvider>
      <LanguageProvider>
        <CommercialInboxButton leads={[]} onLinked={vi.fn()} />
      </LanguageProvider>
    </ThemeProvider>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Commercial inbox' }));
  expect(await screen.findByText('Website inquiry')).toBeInTheDocument();
  expect(screen.getByText('Opted out')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Open in Gmail (opens in a new tab)' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Review lead link' }));
  expect(
    await screen.findByText('Several leads have this email. Select the correct one.'),
  ).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Link existing lead' })).toHaveAttribute(
    'aria-disabled',
    'true',
  );
  expect(vi.mocked(requestNow).mock.calls.some(([, options]) => options?.method === 'POST')).toBe(
    false,
  );
});
