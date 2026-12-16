import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';
import { ClientSourcesButton } from '@/components/clients/ClientSourcesButton';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { requestNow } from '@/lib/api';

vi.mock('@/lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/api')>()),
  requestNow: vi.fn(),
}));

const route = '/api/v1/clients/8/source-records/';
const item = {
  object_id: 'thread-8',
  title: 'First meeting',
  activity: null,
  participants: ['contact@example.com'],
  mime_type: '',
  archived: false,
  match: 'ambiguous',
  url: 'https://mail.google.com/mail/u/shared@example.com/#all/thread-8',
  link_id: null,
};

const gmail = {
  provider: 'gmail',
  account: 'shared@example.com',
  error: '',
  status: 'connected',
  stale: false,
  linked: [],
  candidates: [item],
  more: false,
};

function openPanel(readOnly = false) {
  render(
    <ThemeProvider>
      <LanguageProvider>
        <ClientSourcesButton clientId={8} name="Northwind" readOnly={readOnly} />
      </LanguageProvider>
    </ThemeProvider>,
  );
  return userEvent.click(screen.getByRole('button', { name: /email and documents/i }));
}

beforeEach(() => {
  localStorage.setItem('luminaw_os_lang', 'en');
  localStorage.setItem('luminaw_os_theme', 'light');
  vi.mocked(requestNow).mockReset();
});

it('asks the Owner to choose an ambiguous thread before linking it', async () => {
  const response = {
    sources: [gmail],
    contacts: [],
    next_action: { title: 'Review scope', due_date: null },
  };
  vi.mocked(requestNow)
    .mockResolvedValueOnce(response)
    .mockResolvedValueOnce(undefined)
    .mockResolvedValueOnce({
      ...response,
      sources: [{ ...gmail, candidates: [], linked: [{ ...item, link_id: 42 }] }],
    });

  await openPanel();

  expect(
    await screen.findByText('Matches several clients. Review before linking.'),
  ).toBeInTheDocument();
  expect(screen.getByText('Review scope')).toBeInTheDocument();
  expect(vi.mocked(requestNow)).toHaveBeenCalledTimes(1);
  await userEvent.click(screen.getByRole('button', { name: /link to client/i }));
  expect(vi.mocked(requestNow)).toHaveBeenCalledWith(route, {
    method: 'POST',
    body: JSON.stringify({ provider: 'gmail', account: gmail.account, object_id: item.object_id }),
  });
  expect(await screen.findByRole('button', { name: /unlink/i })).toBeInTheDocument();
});

it("projects show the client's existing links without offering to attach unrelated records", async () => {
  vi.mocked(requestNow).mockResolvedValueOnce({
    contacts: [],
    next_action: null,
    sources: [{ ...gmail, linked: [{ ...item, link_id: 42 }] }],
  });
  await openPanel(true);
  expect(await screen.findByRole('link', { name: /first meeting/i })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /link to client|unlink/i })).not.toBeInTheDocument();
});
