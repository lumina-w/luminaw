import { useEffect, useState, type FormEvent } from 'react';
import { Badge, Button, Dialog, Field, Heading, Input, Notice, Text, TextLink } from '@luminaw/ui';
import { useLanguage } from '@/contexts/LanguageContext';
import { ApiError, requestNow } from '@/lib/api';

type SourceRecord = {
  object_id: string;
  title: string;
  activity: string | null;
  participants: string[];
  mime_type: string;
  archived: boolean;
  url: string;
  match: '' | 'suggested' | 'ambiguous';
  link_id: number | null;
};

type SourceGroup = {
  provider: 'gmail' | 'drive';
  account: string;
  status: 'authorization_required' | 'paused' | 'connected' | 'error' | 'unregistered';
  error: string;
  stale: boolean;
  linked: SourceRecord[];
  candidates: SourceRecord[];
  more: boolean;
};

type SourceData = {
  sources: SourceGroup[];
  contacts: { id: number; name: string; email: string; verified: boolean }[];
  next_action: { title: string; due_date: string | null } | null;
};

export function ClientSourcesButton({
  clientId,
  name,
  readOnly = false,
}: {
  clientId: number;
  name: string;
  readOnly?: boolean;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="compact"
        icon="link"
        aria-label={`${t.clientSources.title} · ${name}`}
        onClick={() => setOpen(true)}
      >
        {t.clientSources.title}
      </Button>
      {open && (
        <Dialog className="m-auto" open title={name} onClose={() => setOpen(false)}>
          <ClientSourcesPanel clientId={clientId} readOnly={readOnly} />
        </Dialog>
      )}
    </>
  );
}

function ClientSourcesPanel({ clientId, readOnly }: { clientId: number; readOnly: boolean }) {
  const { locale, t } = useLanguage();
  const copy = t.clientSources;
  const [data, setData] = useState<SourceData>();
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const path = `/api/v1/clients/${clientId}/source-records/`;
  const time = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });
  const day = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' });

  useEffect(() => {
    const request = new AbortController();
    requestNow<SourceData>(query ? path + 'search/' : path, {
      cache: 'no-store',
      signal: request.signal,
      ...(query ? { method: 'POST', body: JSON.stringify({ query }) } : {}),
    })
      .then((result) => {
        if (!request.signal.aborted) setData(result);
      })
      .catch(() => {
        if (!request.signal.aborted) {
          setData(undefined);
          setError('generic');
        }
      })
      .finally(() => {
        if (!request.signal.aborted) setLoading(false);
      });
    return () => request.abort();
  }, [path, query, reload]);

  function refresh() {
    setLoading(true);
    setError('');
    setReload((value) => value + 1);
  }

  async function change(suffix: string, method: string, body?: object) {
    setSaving(true);
    setError('');
    try {
      await requestNow(path + suffix, { method, body: body && JSON.stringify(body) });
      refresh();
    } catch (err) {
      setError(err instanceof ApiError ? (err.code ?? 'generic') : 'generic');
    } finally {
      setSaving(false);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    setQuery(search.trim());
    refresh();
  }

  return (
    <div className="grid gap-(--w-space-4)" aria-busy={loading || saving}>
      {error && (
        <Notice tone="danger">
          {copy.errors[error as keyof typeof copy.errors] ?? copy.errors.generic}{' '}
          <Button type="button" variant="tertiary" onClick={refresh}>
            {t.companyConnections.retry}
          </Button>
        </Notice>
      )}
      {loading && <Text role="status">{copy.loading}</Text>}
      {data && (
        <>
          <section className="grid gap-(--w-space-2)">
            <Heading level={3} variant="heading-xs">
              {copy.nextAction}
            </Heading>
            <Text>{data.next_action?.title ?? copy.noAction}</Text>
            {data.next_action?.due_date && (
              <Text tone="secondary">
                {day.format(new Date(data.next_action.due_date + 'T12:00:00'))}
              </Text>
            )}
          </section>
          {!readOnly && data.contacts.length > 0 && (
            <section className="grid gap-(--w-space-2)">
              <Heading level={3} variant="heading-xs">
                {copy.contacts}
              </Heading>
              <ul className="grid gap-(--w-space-2)">
                {data.contacts.map((contact) => (
                  <li
                    key={contact.id}
                    className="flex flex-wrap items-center justify-between gap-(--w-space-2)"
                  >
                    <Text>
                      {contact.name} · {contact.email}
                    </Text>
                    <Button
                      type="button"
                      variant="ghost"
                      icon={contact.verified ? 'x' : 'check'}
                      disabled={loading || saving}
                      disabledReason={copy.loading}
                      onClick={() =>
                        void change(
                          `contacts/${contact.id}/`,
                          contact.verified ? 'DELETE' : 'PUT',
                          contact.verified ? undefined : { email: contact.email },
                        )
                      }
                    >
                      {contact.verified ? copy.removeVerification : copy.confirmContact}
                    </Button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {!readOnly && (
            <form className="flex flex-wrap items-end gap-(--w-space-2)" onSubmit={submit}>
              <Field label={copy.search}>
                {(control) => (
                  <Input
                    {...control}
                    type="search"
                    maxLength={255}
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                )}
              </Field>
              <Button type="submit" variant="secondary" icon="magnifying-glass">
                {copy.find}
              </Button>
            </form>
          )}
          {data.sources.map((group) => (
            <section key={group.provider} className="grid gap-(--w-space-2)">
              <Heading level={3} variant="heading-xs">
                {group.provider === 'gmail' ? copy.email : copy.documents}
              </Heading>
              <Text tone="secondary">
                {t.companyConnections.status[group.status]}
                {group.stale && group.status === 'connected'
                  ? ' · ' + t.companyConnections.stale
                  : ''}
              </Text>
              {group.error && (
                <Notice tone="warning">
                  {t.companyConnections.errors[
                    group.error as keyof typeof t.companyConnections.errors
                  ] ?? t.companyConnections.errors.generic}
                </Notice>
              )}
              {group.linked.length === 0 && <Text tone="secondary">{copy.empty}</Text>}
              <ul className="grid gap-(--w-space-2)">
                {[...group.linked, ...(readOnly ? [] : group.candidates)].map((item) => (
                  <li
                    key={item.link_id ? `link-${item.link_id}` : `source-${item.object_id}`}
                    className="grid gap-(--w-space-1)"
                  >
                    {item.url ? (
                      <TextLink href={item.url} external>
                        {item.title || copy.noSubject}
                      </TextLink>
                    ) : (
                      <Text>{copy.unavailable}</Text>
                    )}
                    {item.activity && (
                      <Text variant="caption" tone="secondary">
                        {[
                          time.format(new Date(item.activity)),
                          item.mime_type,
                          ...item.participants,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </Text>
                    )}
                    <div className="flex flex-wrap items-center gap-(--w-space-2)">
                      {item.archived && <Badge>{copy.archived}</Badge>}
                      {item.match && !item.link_id && <Badge>{copy[item.match]}</Badge>}
                      {!readOnly && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="compact"
                          icon={item.link_id ? 'x' : 'link'}
                          disabled={loading || saving}
                          disabledReason={copy.loading}
                          aria-label={`${item.link_id ? copy.unlink : copy.link} · ${item.title || copy.unavailable}`}
                          onClick={() =>
                            void (item.link_id
                              ? change(`${item.link_id}/`, 'DELETE')
                              : change('', 'POST', {
                                  provider: group.provider,
                                  account: group.account,
                                  object_id: item.object_id,
                                }))
                          }
                        >
                          {item.link_id ? copy.unlink : copy.link}
                        </Button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              {!readOnly && group.more && <Text tone="secondary">{copy.refine}</Text>}
            </section>
          ))}
        </>
      )}
    </div>
  );
}
