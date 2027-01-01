import { Check, List } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  Badge,
  Button,
  Card,
  Conversation,
  Dialog,
  Field,
  Heading,
  Notice,
  Select,
  Text,
  Link,
} from '@luminaw/ui';
import { useLanguage } from '@/contexts/LanguageContext';
import { ApiError, requestNow } from '@/lib/api';

type Channel = 'web' | 'gmail' | 'whatsapp' | 'meta';

type Choice = { id: number; title: string };
type Sender = { email: string; name: string; leads: Choice[] };
type InboxRow = {
  id: string;
  channel: Channel;
  title: string;
  contact: string;
  at: string;
  lead_id: number | null;
  url: string;
  account: string;
  opted_out: boolean;
  handoff: boolean;
  stage: '' | 'new' | 'qualified' | 'disqualified' | 'converted';
  interest: string;
  owner: string;
  next_action: string;
  senders: Sender[];
  ad_id?: string;
};

type InboxData = {
  gmail_status: 'unregistered' | 'authorization_required' | 'connected' | 'paused' | 'error';
  meta_status: 'configured' | 'disabled';
  rows: InboxRow[];
};
type Interest = { id: number; name: string; state: string };
type Message = { id: number; direction: 'inbound' | 'outbound'; created_at: string; text: string };
const endpoint = '/api/v1/commercial/inbox/';
const channels = ['web', 'gmail', 'whatsapp', 'meta'] as const;

export function CommercialInboxButton({
  leads,
  onLinked,
}: {
  leads: Choice[];
  onLinked: () => void;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" type="button" icon={List} onClick={() => setOpen(true)}>
        {t.commercialInbox.title}
      </Button>
      {open && (
        <Dialog
          open
          className="m-auto"
          title={t.commercialInbox.title}
          onClose={() => setOpen(false)}
        >
          <Inbox leads={leads} onLinked={onLinked} close={() => setOpen(false)} />
        </Dialog>
      )}
    </>
  );
}

function Inbox({
  leads,
  onLinked,
  close,
}: {
  leads: Choice[];
  onLinked: () => void;
  close: () => void;
}) {
  const { t, locale } = useLanguage();
  const copy = t.commercialInbox;
  const [data, setData] = useState<InboxData>();
  const [reload, setReload] = useState(0);
  const [filter, setFilter] = useState('all');
  const [editor, setEditor] = useState<InboxRow | null>(null);
  const [conversation, setConversation] = useState<InboxRow | null>(null);
  const [failed, setFailed] = useState(false);
  const format = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });

  useEffect(() => {
    const controller = new AbortController();
    requestNow<InboxData>(endpoint, { cache: 'no-store', signal: controller.signal })
      .then((response) => {
        if (!controller.signal.aborted) setData(response);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [reload]);

  const rows = data?.rows.filter((row) => filter === 'all' || row.channel === filter) ?? [];
  return (
    <div className="grid gap-(--w-space-4)">
      <Field label={copy.channel}>
        {(control) => (
          <Select
            {...control}
            emptyText={copy.empty}
            value={filter}
            onValueChange={setFilter}
            options={[
              { value: 'all', label: copy.all },
              ...channels.map((value) => ({ value, label: copy[value] })),
            ]}
          />
        )}
      </Field>
      {failed ? (
        <Notice tone="danger">
          {copy.errors.generic}{' '}
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setFailed(false);
              setReload((value) => value + 1);
            }}
          >
            {t.companyConnections.retry}
          </Button>
        </Notice>
      ) : !data ? (
        <Text role="status">{copy.loading}</Text>
      ) : (
        <>
          {(filter === 'all' || filter === 'gmail') && data.gmail_status !== 'connected' && (
            <Text tone="secondary">Gmail · {t.companyConnections.status[data.gmail_status]}</Text>
          )}
          {(filter === 'all' || filter === 'meta') && data.meta_status === 'disabled' && (
            <Text tone="secondary">Meta Lead Ads · {copy.disabled}</Text>
          )}
          {rows.length === 0 && <Text>{copy.empty}</Text>}
          {rows.map((row) => (
            <Card key={row.channel + row.id} className="grid gap-(--w-space-2) wrap-anywhere">
              <div className="flex flex-wrap items-center gap-(--w-space-2)">
                <Badge>{copy[row.channel]}</Badge>
                {row.stage && <Badge>{t.leads[row.stage]}</Badge>}
                {row.opted_out && <Badge>{copy.optedOut}</Badge>}
              </div>
              <Heading level={3} variant="heading-xs">
                {row.title || t.clientSources.noSubject}
              </Heading>
              <Text tone="secondary">
                {[
                  format.format(new Date(row.at)),
                  row.contact,
                  row.interest,
                  row.owner,
                  row.ad_id ? `${copy.adReference} ${row.ad_id}` : '',
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </Text>
              {row.next_action && <Text>{row.next_action}</Text>}
              <div className="flex flex-wrap items-center gap-(--w-space-2)">
                {row.lead_id && (
                  <Link href={`#lead-${row.lead_id}`} onClick={close}>
                    {copy.openLead}
                  </Link>
                )}
                {row.url && (
                  <Link href={row.url} externalLabel={t.common.newTab}>
                    {copy.openEmail}
                  </Link>
                )}
                {row.channel === 'whatsapp' && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setConversation(conversation?.id === row.id ? null : row)}
                  >
                    {copy.openConversation}
                  </Button>
                )}
                {row.handoff && <Link href="/">{t.attention.title}</Link>}
                {!row.lead_id && row.channel !== 'web' && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() =>
                      setEditor(
                        editor?.id === row.id && editor.channel === row.channel ? null : row,
                      )
                    }
                  >
                    {copy.review}
                  </Button>
                )}
              </div>
              {conversation?.id === row.id && row.channel === 'whatsapp' && (
                <WhatsAppMessages key={row.id} id={row.id} label={row.contact || row.title} />
              )}
              {editor?.id === row.id && editor.channel === row.channel && (
                <ReviewForm
                  key={row.channel + row.id}
                  row={row}
                  leads={leads}
                  onSaved={() => {
                    setEditor(null);
                    setReload((value) => value + 1);
                    onLinked();
                  }}
                />
              )}
            </Card>
          ))}
        </>
      )}
    </div>
  );
}

function WhatsAppMessages({ id, label }: { id: string; label: string }) {
  const { locale, t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    requestNow<{ messages: Message[] }>(`/api/v1/whatsapp/conversations/${id}/messages/`, {
      cache: 'no-store',
      signal: controller.signal,
    })
      .then((data) => {
        if (!controller.signal.aborted) setMessages(data.messages.slice(-12));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [id]);
  if (failed) return <Notice tone="danger">{t.commercialInbox.errors.generic}</Notice>;
  if (!messages) return <Text role="status">{t.commercialInbox.loading}</Text>;
  if (!messages.length) return <Text>{t.commercialInbox.empty}</Text>;
  const dates = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });
  return (
    <Conversation
      label={label}
      messages={messages.map((message) => ({
        id: String(message.id),
        author: t.commercialInbox[message.direction],
        own: message.direction === 'outbound',
        dateTime: message.created_at,
        time: dates.format(new Date(message.created_at)),
        body: message.text,
      }))}
    />
  );
}

function ReviewForm({
  row,
  leads,
  onSaved,
}: {
  row: InboxRow;
  leads: Choice[];
  onSaved: () => void;
}) {
  const { t } = useLanguage();
  const copy = t.commercialInbox;
  const gmail = row.channel === 'gmail';
  const [email, setEmail] = useState(row.senders.length === 1 ? row.senders[0].email : '');
  const [choice, setChoice] = useState('');
  const [interests, setInterests] = useState<{ value: string; label: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const sender = row.senders.find((item) => item.email === email);
  const known = gmail ? (sender?.leads ?? []) : leads;

  useEffect(() => {
    if (!gmail) return;
    const controller = new AbortController();
    Promise.all(
      ['products', 'services'].map((resource) =>
        requestNow<Interest[]>(`/api/v1/${resource}/`, { signal: controller.signal }),
      ),
    )
      .then(([products, services]) => {
        if (!controller.signal.aborted) {
          const options = (items: Interest[], kind: 'product' | 'service') =>
            items
              .filter((item) => item.state !== 'archived')
              .map((item) => ({
                value: `${kind}:${item.id}`,
                label: item.name,
              }));
          setInterests([...options(products, 'product'), ...options(services, 'service')]);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setError('generic');
      });
    return () => controller.abort();
  }, [gmail]);

  async function save(event: FormEvent) {
    event.preventDefault();
    if (busy || !choice || (gmail && !sender)) return;
    const [kind, id] = choice.split(':');
    const url = endpoint + (gmail ? 'gmail/lead/' : `whatsapp/${row.id}/lead/`);
    setBusy(true);
    setError('');
    try {
      await requestNow(url, {
        method: 'POST',
        body: JSON.stringify({
          ...(gmail ? { account: row.account, thread_id: row.id, email } : {}),
          [kind]: Number(id),
        }),
      });
      onSaved();
    } catch (failure) {
      setError(failure instanceof ApiError ? (failure.code ?? 'generic') : 'generic');
    } finally {
      setBusy(false);
    }
  }

  const options = known.map((lead) => ({
    value: `lead:${lead.id}`,
    label: `#${lead.id} · ${lead.title}`,
  }));
  return (
    <form className="grid gap-(--w-space-2)" onSubmit={save}>
      {error && (
        <Notice tone="danger">
          {copy.errors[error as keyof typeof copy.errors] ?? copy.errors.generic}
        </Notice>
      )}
      {gmail && (
        <Field label={copy.sender} required>
          {(control) => (
            <Select
              {...control}
              emptyText={copy.empty}
              placeholder={copy.sender}
              value={email}
              onValueChange={(value) => {
                setEmail(value);
                setChoice('');
              }}
              options={row.senders.map((item) => ({
                value: item.email,
                label: `${item.name} · ${item.email}`,
              }))}
            />
          )}
        </Field>
      )}
      {(!gmail || sender) && (
        <Field label={gmail && !known.length ? copy.newInterest : copy.existing} required>
          {(control) => (
            <Select
              {...control}
              emptyText={copy.empty}
              placeholder={gmail && !known.length ? copy.newInterest : copy.existing}
              value={choice}
              onValueChange={setChoice}
              options={gmail && !known.length ? interests : options}
            />
          )}
        </Field>
      )}
      {gmail && known.length > 1 && <Text tone="secondary">{copy.ambiguous}</Text>}
      <Button
        type="submit"
        icon={Check}
        disabled={busy || !choice}
        disabledReason={t.common.completeFields}
      >
        {gmail && !known.length ? copy.createLead : copy.linkLead}
      </Button>
    </form>
  );
}
