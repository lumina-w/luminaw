import { Check, Plus, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  Button,
  Card,
  Dialog,
  EmptyState,
  Field,
  Heading,
  Input,
  Notice,
  Select,
  Text,
} from '@luminaw/ui';
import { CommercialInboxButton } from '@/components/clients/CommercialInbox';
import { LoadingPage } from '@/components/layout/LoadingPage';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { apiRequest } from '@/lib/api';
import type { Client } from '@/types/api';

type Stage = 'new' | 'qualified' | 'disqualified' | 'converted';
interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  region: string;
  operation_type: string;
  site_count: number | null;
  person_count: number | null;
  records_system: string;
  plan_interest: string;
  message: string;
  product_name: string | null;
  service_name: string | null;
  interest: string;
  declared_stage: string;
  stage: Stage;
  source: string;
  origin: string;
  locale: string;
  consent_at: string | null;
  consent_version: string;
  form_type: string;
}

export function LeadsPage() {
  const { auth } = useAuth();
  const { t } = useLanguage();
  const labels: Record<string, string> = t.leads;
  const [leads, setLeads] = useState<Lead[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [revision, setRevision] = useState(0);
  const [selected, setSelected] = useState<Lead | null>(null);
  const [client, setClient] = useState('none');
  const [nextAction, setNextAction] = useState('');
  const [date, setDate] = useState('');
  const [pending, setPending] = useState(false);
  const owner = auth.user?.role === 'owner';

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      apiRequest<Lead[]>('/api/v1/leads/', { signal: controller.signal }),
      owner
        ? apiRequest<Client[]>('/api/v1/clients/', { signal: controller.signal })
        : Promise.resolve([]),
    ])
      .then(([records, existingClients]) => {
        if (!controller.signal.aborted) {
          setLeads(records);
          setClients(existingClients);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [owner, revision]);

  async function changeStage(lead: Lead, stage: Exclude<Stage, 'converted'>) {
    setPending(true);
    setError(false);
    try {
      await apiRequest(`/api/v1/leads/${lead.id}/qualify/`, {
        method: 'POST',
        body: JSON.stringify({ stage }),
      });
      setRevision((value) => value + 1);
    } catch {
      setError(true);
    } finally {
      setPending(false);
    }
  }

  async function convert(event: FormEvent) {
    event.preventDefault();
    if (!selected || !date || !nextAction.trim() || pending) return;
    setPending(true);
    setError(false);
    try {
      await apiRequest(`/api/v1/leads/${selected.id}/convert/`, {
        method: 'POST',
        body: JSON.stringify({
          client: client === 'none' ? null : Number(client),
          next_action: nextAction,
          follow_up_date: date,
        }),
      });
      setSelected(null);
      setRevision((value) => value + 1);
    } catch {
      setError(true);
    } finally {
      setPending(false);
    }
  }

  if (loading) return <LoadingPage />;
  return (
    <div className="grid gap-(--w-space-4)">
      {owner && (
        <div className="flex justify-end">
          <CommercialInboxButton
            leads={leads.map((lead) => ({ id: lead.id, title: lead.company || lead.name }))}
            onLinked={() => setRevision((value) => value + 1)}
          />
        </div>
      )}
      {error && <Notice tone="danger">{t.leads.error}</Notice>}
      {!leads.length && !error && <EmptyState title={t.leads.empty} />}
      {leads.map((lead) => (
        <Card key={lead.id} id={`lead-${lead.id}`}>
          <div className="grid gap-(--w-space-3)">
            <Heading level={3}>
              {lead.name}
              {lead.company ? `, ${lead.company}` : ''}
            </Heading>
            <Text>
              {lead.email}
              {lead.phone ? ` · ${lead.phone}` : ''}
            </Text>
            <Text>
              {[
                t.leads[lead.stage],
                lead.form_type === 'gmail'
                  ? t.commercialInbox.gmail
                  : (labels[lead.form_type] ?? lead.form_type),
                lead.locale,
              ]
                .filter(Boolean)
                .join(' · ')}
            </Text>
            {(lead.product_name || lead.service_name) && (
              <Text>
                {t.leads.interest}: {lead.product_name || lead.service_name}
              </Text>
            )}
            {lead.interest && (
              <Text>
                {t.leads.interest}: {labels[lead.interest] ?? lead.interest}
              </Text>
            )}
            {lead.declared_stage && (
              <Text>
                {t.leads.declared}: {labels[lead.declared_stage] ?? lead.declared_stage}
              </Text>
            )}
            {lead.message && <Text>{lead.message}</Text>}
            {lead.region && (
              <Text>
                {t.leads.region}: {lead.region}
              </Text>
            )}
            {lead.operation_type && (
              <Text>
                {t.leads.operation}: {labels[lead.operation_type] ?? lead.operation_type}
              </Text>
            )}
            {lead.site_count != null && (
              <Text>
                {t.leads.sites}: {lead.site_count}
              </Text>
            )}
            {lead.person_count != null && (
              <Text>
                {t.leads.people}: {lead.person_count}
              </Text>
            )}
            {lead.records_system && (
              <Text>
                {t.leads.records}: {lead.records_system}
              </Text>
            )}
            {lead.plan_interest && (
              <Text>
                {t.leads.planInterest}: {lead.plan_interest}
              </Text>
            )}
            <Text>
              {t.leads.source}: {lead.origin}
              {lead.source}
            </Text>
            {lead.consent_at ? (
              <Text>
                {t.leads.consent}: {lead.consent_version} ·{' '}
                {new Date(lead.consent_at).toLocaleString()}
              </Text>
            ) : (
              <Text tone="secondary">{t.commercialInbox.noConsent}</Text>
            )}
            {owner && lead.stage !== 'converted' && (
              <div className="flex flex-wrap gap-(--w-space-3)">
                {lead.stage !== 'qualified' && (
                  <Button
                    type="button"
                    icon={Check}
                    disabled={pending}
                    disabledReason={t.sales.saving}
                    onClick={() => void changeStage(lead, 'qualified')}
                  >
                    {t.leads.qualify}
                  </Button>
                )}
                {lead.stage !== 'disqualified' && (
                  <Button
                    type="button"
                    icon={X}
                    variant="secondary"
                    disabled={pending}
                    disabledReason={t.sales.saving}
                    onClick={() => void changeStage(lead, 'disqualified')}
                  >
                    {t.leads.disqualify}
                  </Button>
                )}
                {lead.stage !== 'new' && (
                  <Button
                    type="button"
                    icon={Check}
                    variant="secondary"
                    disabled={pending}
                    disabledReason={t.sales.saving}
                    onClick={() => void changeStage(lead, 'new')}
                  >
                    {t.leads.reset}
                  </Button>
                )}
                {lead.stage === 'qualified' && (
                  <Button
                    type="button"
                    icon={Plus}
                    onClick={() => {
                      setSelected(lead);
                      setClient('none');
                      setDate('');
                      setNextAction('');
                    }}
                  >
                    {t.leads.convert}
                  </Button>
                )}
              </div>
            )}
          </div>
        </Card>
      ))}
      <Dialog open={Boolean(selected)} title={t.leads.convert} onClose={() => setSelected(null)}>
        <form className="grid gap-(--w-gap-2xl)" onSubmit={convert}>
          {error && <Notice tone="danger">{t.leads.error}</Notice>}
          <Field label={t.leads.client}>
            {(control) => (
              <Select
                {...control}
                value={client}
                onValueChange={setClient}
                placeholder={t.leads.noClient}
                emptyText={t.leads.noClient}
                options={[
                  { value: 'none', label: t.leads.noClient },
                  ...clients.map((item) => ({ value: String(item.id), label: item.name })),
                ]}
              />
            )}
          </Field>
          <Field label={t.leads.action} required>
            {(control) => (
              <Input
                {...control}
                value={nextAction}
                onChange={(event) => setNextAction(event.target.value)}
              />
            )}
          </Field>
          <Field label={t.leads.date} required>
            {(control) => (
              <Input
                {...control}
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
            )}
          </Field>
          <Button
            type="submit"
            icon={Check}
            disabled={pending || !date || !nextAction.trim()}
            disabledReason={t.common.completeFields}
          >
            {t.leads.convert}
          </Button>
        </form>
      </Dialog>
    </div>
  );
}
