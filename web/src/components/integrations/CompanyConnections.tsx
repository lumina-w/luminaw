import { useEffect, useState, type FormEvent } from 'react';
import {
  Button,
  Card,
  ConfirmDialog,
  Field,
  Heading,
  Input,
  Notice,
  SectionHeader,
  Text,
} from '@luminaw/ui';
import { useLanguage } from '@/contexts/LanguageContext';
import { ApiError, requestNow } from '@/lib/api';

type Provider = 'gmail' | 'drive';
type Connection = {
  id: number;
  provider: Provider;
  account_email: string;
  drive_folder_id: string;
  authorized: boolean;
  paused: boolean;
  status: 'authorization_required' | 'paused' | 'connected' | 'error';
  last_synced_at: string | null;
  stale: boolean;
  sync_error: string;
  updated_at: string;
};

const route = '/api/v1/commercial/company-connections/';
const providers: { id: Provider; name: string }[] = [
  { id: 'gmail', name: 'Gmail' },
  { id: 'drive', name: 'Google Drive' },
];

export function CompanyConnections() {
  const { locale, t } = useLanguage();
  const copy = t.companyConnections;
  const [items, setItems] = useState<Connection[]>();
  const [error, setError] = useState('');
  const [result] = useState(() =>
    new URLSearchParams(window.location.search).get('company_google'),
  );
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    requestNow<Connection[]>(route, { signal: controller.signal, cache: 'no-store' })
      .then(setItems)
      .catch(() => {
        if (!controller.signal.aborted) setError('load_failed');
      });
    return () => controller.abort();
  }, [retry]);

  useEffect(() => {
    if (!result) return;
    const url = new URL(window.location.href);
    url.searchParams.delete('company_google');
    window.history.replaceState(window.history.state, '', url);
  }, [result]);

  function save(updated: Connection) {
    setItems((previous) => [...(previous ?? []).filter((item) => item.id !== updated.id), updated]);
  }

  return (
    <section aria-label={copy.title} className="grid gap-(--w-space-4)">
      <SectionHeader title={copy.title} variant="heading-xs" />
      {result && (
        <Notice tone={result === 'connected' ? 'success' : 'danger'}>
          {result === 'connected'
            ? copy.connected
            : (copy.errors[result as keyof typeof copy.errors] ?? copy.errors.generic)}
        </Notice>
      )}
      {error && (
        <Notice tone="danger">
          {copy.errors.load_failed}{' '}
          <Button
            variant="tertiary"
            onClick={() => {
              setError('');
              setRetry((previous) => previous + 1);
            }}
          >
            {copy.retry}
          </Button>
        </Notice>
      )}
      {items && (
        <div className="grid gap-(--w-space-4) sm:grid-cols-2">
          {providers.map(({ id, name }) => (
            <ConnectionCard
              key={id}
              provider={id}
              name={name}
              item={items.find((item) => item.provider === id)}
              save={save}
              locale={locale}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function ConnectionCard({
  provider,
  name,
  item,
  save,
  locale,
}: {
  provider: Provider;
  name: string;
  item?: Connection;
  save: (connection: Connection) => void;
  locale: string;
}) {
  const { t } = useLanguage();
  const copy = t.companyConnections;
  const [email, setEmail] = useState<string>();
  const [folder, setFolder] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);
  const [error, setError] = useState('');
  const path = item ? route + item.id + '/' : route;
  const account = email ?? item?.account_email ?? '';
  const folderId = folder ?? item?.drive_folder_id ?? '';
  const hasUnsavedConfiguration =
    !!item && (account !== item.account_email || folderId !== item.drive_folder_id);

  async function submit(action: 'save' | 'pause' | 'authorize' | 'revoke') {
    if (busy || (action === 'save' && item?.authorized)) return;
    setBusy(true);
    setError('');
    const headers = item ? { 'X-Base-Version': item.updated_at } : undefined;
    try {
      if (action === 'authorize') {
        const { url } = await requestNow<{ url: string }>(path + 'authorize/', {
          method: 'POST',
          headers,
        });
        window.location.assign(url);
        return;
      }
      const body =
        action === 'pause'
          ? { paused: !item?.paused }
          : {
              ...(item ? {} : { provider }),
              account_email: account.trim(),
              ...(provider === 'drive' ? { drive_folder_id: folderId.trim() } : {}),
            };
      const updated = await requestNow<Connection>(action === 'revoke' ? path + 'revoke/' : path, {
        method: action === 'revoke' || !item ? 'POST' : 'PATCH',
        headers,
        ...(action === 'revoke' ? {} : { body: JSON.stringify(body) }),
      });
      setEmail(undefined);
      setFolder(undefined);
      save(updated);
      setConfirmDisconnect(false);
    } catch (err) {
      setError(err instanceof ApiError ? (err.code ?? 'generic') : 'generic');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="grid content-start gap-(--w-space-3)">
      <Heading level={3} variant="heading-xs">
        {name}
      </Heading>
      <Text>{item ? copy.status[item.status] : copy.status.unregistered}</Text>
      {item && (
        <Text tone="secondary">
          {copy.readOnly} ·{' '}
          {item.last_synced_at
            ? new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(
                new Date(item.last_synced_at),
              )
            : copy.neverSynced}
          {item.last_synced_at && item.stale ? ' · ' + copy.stale : ''}
        </Text>
      )}
      <form
        className="grid gap-(--w-space-3)"
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          void submit('save');
        }}
      >
        <Field label={copy.email} required>
          {(control) => (
            <Input
              {...control}
              type="email"
              value={account}
              readOnly={busy || item?.authorized}
              onChange={(event) => setEmail(event.currentTarget.value)}
            />
          )}
        </Field>
        {provider === 'drive' && (
          <Field label={copy.folder} required>
            {(control) => (
              <Input
                {...control}
                value={folderId}
                readOnly={busy || item?.authorized}
                onChange={(event) => setFolder(event.currentTarget.value)}
              />
            )}
          </Field>
        )}
        <div className="flex flex-wrap gap-(--w-space-2)">
          {!item?.authorized && (
            <Button
              type="submit"
              variant="primary"
              icon="check"
              disabled={busy}
              disabledReason={copy.working}
            >
              {copy.save}
            </Button>
          )}
          {item && (!item.authorized || item.sync_error === 'authorization_expired') && (
            <Button
              type="button"
              variant="primary"
              icon="link"
              disabled={busy || hasUnsavedConfiguration}
              disabledReason={hasUnsavedConfiguration ? copy.saveFirst : copy.working}
              onClick={() => void submit('authorize')}
            >
              {item.authorized ? copy.reconnect : copy.authorize}
            </Button>
          )}
          {item && (
            <Button
              type="button"
              variant="secondary"
              disabled={busy}
              disabledReason={copy.working}
              icon={item.paused ? 'play' : 'clock'}
              onClick={() => void submit('pause')}
            >
              {item.paused ? copy.resume : copy.pause}
            </Button>
          )}
          {item?.authorized && (
            <Button
              type="button"
              variant="secondary"
              disabled={busy}
              disabledReason={copy.working}
              tone="danger"
              icon="trash"
              onClick={() => setConfirmDisconnect(true)}
            >
              {copy.revoke}
            </Button>
          )}
        </div>
      </form>
      <ConfirmDialog
        className="m-auto"
        open={confirmDisconnect}
        title={copy.disconnectTitle}
        tone="danger"
        loading={busy}
        loadingLabel={copy.working}
        confirmLabel={copy.revoke}
        cancelLabel={t.common.cancel}
        onClose={() => setConfirmDisconnect(false)}
        onConfirm={() => void submit('revoke')}
      >
        <Text>{copy.disconnectDetails}</Text>
        {error && (
          <Notice tone="danger">
            {copy.errors[error as keyof typeof copy.errors] ?? copy.errors.generic}
          </Notice>
        )}
      </ConfirmDialog>
      {!confirmDisconnect && (error || item?.sync_error) && (
        <Notice tone="danger">
          {copy.errors[(error || item?.sync_error) as keyof typeof copy.errors] ??
            copy.errors.generic}
        </Notice>
      )}
    </Card>
  );
}
