import type { ReactNode } from 'react';
import {
  Badge,
  Card,
  Code,
  DetailList,
  EmptyState,
  Heading,
  LineChart,
  Row,
  StatGrid,
  StatusBadge,
  Text,
  Link,
  type TabItem,
} from '@luminaw/ui';
import type { Locale, Translations } from '@/i18n/translations';
import type {
  CatalogPlan,
  LocalizedText,
  ProductCatalog,
  ProductProfile,
  ProductSnapshot,
} from '@/types/api';

/**
 * Tabs of a product fed by an integration source. Every value comes from the
 * producer's API replica (`snapshot`): the commercial profile, activity and
 * accounts of `/internal/commercial/v1` and the catalog of `/internal/catalog/v1`.
 * Nothing here reads the product's own Lúmina OS record.
 */
interface ProducerTabsInput {
  snapshot: ProductSnapshot;
  t: Translations;
  locale: Locale;
}

type StatusTone = 'success' | 'info' | 'warning' | 'danger' | 'neutral';

const AVAILABILITY_TONES: Record<string, StatusTone> = {
  open: 'success',
  beta: 'info',
  waitlist: 'warning',
  maintenance: 'danger',
};
const FEATURE_TONES: Record<string, StatusTone> = {
  available: 'success',
  beta: 'info',
  coming_soon: 'warning',
  deprecated: 'neutral',
};
const PLAN_TONES: Record<string, StatusTone> = {
  active: 'success',
  draft: 'warning',
  archived: 'neutral',
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-(--w-space-2)">
      <Heading level={2} variant="label-md">
        {title}
      </Heading>
      {children}
    </section>
  );
}

export function producerTabs({ snapshot, t, locale }: ProducerTabsInput): TabItem[] {
  const p = t.products.profile;
  const c = t.products.producer;
  const empty = t.common.empty;
  const profile: ProductProfile | null = snapshot.profile ?? null;
  const catalog: ProductCatalog | null = snapshot.catalog ?? null;
  const product = catalog?.product ?? null;
  const numbers = new Intl.NumberFormat(locale);
  const dates = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });
  const days = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
  const text = (value: LocalizedText | null | undefined) => (value ? value[locale] : null);
  const day = (iso: string) => days.format(new Date(`${iso}T00:00:00Z`));
  const healthLabels: Partial<Record<string, string>> = t.integrations.healthStates;
  const syncedAt = [profile?.synced_at, catalog?.synced_at].filter(Boolean).sort().pop();

  const sourceNote = (
    <Text variant="caption" tone="secondary">
      {c.source}
      {syncedAt ? ` ${c.syncedAt}: ${dates.format(new Date(syncedAt))}.` : ''}
    </Text>
  );
  const noCatalog = <EmptyState title={c.noCatalog} />;

  const price = (plan: CatalogPlan) =>
    plan.prices.length === 0 ? (
      <Text variant="body-sm">{c.pricingModes[plan.pricing_mode]}</Text>
    ) : (
      <ul className="grid gap-(--w-space-1)">
        {plan.prices.map((entry) => {
          const money = new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: entry.currency,
          });
          return (
            <li key={`${entry.currency}-${entry.interval}`}>
              <Text variant="body-sm">
                {money.format(Number(entry.amount))} {c.intervals[entry.interval]}
                {entry.launch_amount !== null &&
                  ` · ${c.launchPrice}: ${money.format(Number(entry.launch_amount))}`}
              </Text>
            </li>
          );
        })}
      </ul>
    );

  const limitValue = (limit: CatalogPlan['limits'][number]) => {
    if (limit.value === null) return c.unlimited;
    if (typeof limit.value === 'boolean') return limit.value ? c.yes : c.no;
    return typeof limit.value === 'number' ? numbers.format(limit.value) : limit.value;
  };

  const featureNames = new Map(
    (catalog?.features ?? []).map((feature) => [feature.code, feature.name[locale]]),
  );
  const activity = snapshot.activity;
  const trend = snapshot.activity_trend ?? [];
  const shortDay = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
  const trendDays = trend.map((row) => shortDay.format(new Date(`${row.date}T00:00:00Z`)));

  return [
    {
      value: 'overview',
      label: t.products.tabs.overview,
      icon: 'squares-four',
      content: (
        <Card className="grid gap-(--w-space-5) wrap-anywhere">
          {sourceNote}
          {product && (
            <div className="grid gap-(--w-space-1)">
              <Heading level={2} variant="label-md">
                {product.name}
              </Heading>
              <Text>{text(product.tagline)}</Text>
              <Text variant="body-sm" tone="secondary">
                {text(product.summary)}
              </Text>
            </div>
          )}
          <DetailList
            columns={3}
            items={[
              {
                id: 'availability',
                label: c.availability,
                value: product ? (
                  <StatusBadge tone={AVAILABILITY_TONES[product.availability]}>
                    {c.availabilities[product.availability]}
                  </StatusBadge>
                ) : (
                  empty
                ),
              },
              {
                id: 'status',
                label: p.status,
                value: profile?.commercial_status ? p.statuses[profile.commercial_status] : empty,
              },
              {
                id: 'production',
                label: p.inProduction,
                value:
                  profile?.in_production == null ? empty : profile.in_production ? p.yes : p.no,
              },
              {
                id: 'launched',
                label: p.launchedOn,
                value: profile?.launched_on ? day(profile.launched_on) : empty,
              },
              {
                id: 'app',
                label: c.app,
                value: product ? (
                  <Link href={product.app_url} externalLabel={t.common.newTab}>
                    {product.app_url}
                  </Link>
                ) : (
                  empty
                ),
              },
              {
                id: 'docs',
                label: c.docs,
                value: product ? (
                  <Link href={product.docs_url} externalLabel={t.common.newTab}>
                    {product.docs_url}
                  </Link>
                ) : (
                  empty
                ),
              },
              {
                id: 'support',
                label: c.supportEmail,
                value: product ? (
                  <Link href={`mailto:${product.support_email}`}>{product.support_email}</Link>
                ) : (
                  empty
                ),
              },
              { id: 'whatsapp', label: c.whatsapp, value: product?.contact_whatsapp ?? empty },
              {
                id: 'languages',
                label: c.languages,
                value: product?.supported_locales.length
                  ? product.supported_locales.map((code) => code.toUpperCase()).join(', ')
                  : empty,
              },
            ]}
          />
          <Section title={p.summary}>
            <Text variant="body-sm">{profile?.summary ?? empty}</Text>
          </Section>
          <Section title={p.valueProposition}>
            <Text variant="body-sm">{profile?.value_proposition ?? empty}</Text>
          </Section>
          {product?.announcement && (
            <Section title={c.announcement}>
              <Row
                label={text(product.announcement.text) ?? empty}
                className="flex-wrap wrap-anywhere"
                actions={
                  <StatusBadge tone={product.announcement.is_active ? 'success' : 'neutral'}>
                    {product.announcement.is_active ? c.announcementActive : c.announcementInactive}
                  </StatusBadge>
                }
              >
                {product.announcement.cta_url && (
                  <Link href={product.announcement.cta_url} externalLabel={t.common.newTab}>
                    {text(product.announcement.cta_label) ?? product.announcement.cta_url}
                  </Link>
                )}
              </Row>
            </Section>
          )}
        </Card>
      ),
    },
    {
      value: 'metrics',
      label: t.products.tabs.metrics,
      icon: 'chart-line-up',
      content: (
        <Card className="grid gap-(--w-space-5)">
          <div className="flex flex-wrap items-center justify-between gap-(--w-space-2) wrap-anywhere">
            <Code>{snapshot.source}</Code>
            <StatusBadge tone={snapshot.health.state === 'healthy' ? 'success' : 'warning'}>
              {healthLabels[snapshot.health.state] ?? snapshot.health.state}
            </StatusBadge>
          </div>
          {snapshot.accounts && (
            <StatGrid
              framed={false}
              items={[
                { label: t.products.accountsTotal, value: numbers.format(snapshot.accounts.total) },
                {
                  label: t.products.accountsActive,
                  value: numbers.format(snapshot.accounts.active),
                },
                { label: c.accountsDeleted, value: numbers.format(snapshot.accounts.deleted) },
              ]}
            />
          )}
          <Section title={c.activity}>
            {activity ? (
              <>
                <Text variant="caption" tone="secondary">
                  {c.activityAsOf} {day(activity.date)}
                </Text>
                <StatGrid
                  framed={false}
                  items={[
                    { label: c.registeredUsers, value: numbers.format(activity.registered_users) },
                    { label: c.newUsers, value: numbers.format(activity.new_users) },
                    { label: c.activeDay, value: numbers.format(activity.active_users_1d) },
                    { label: c.activeWeek, value: numbers.format(activity.active_users_7d) },
                    { label: c.activeMonth, value: numbers.format(activity.active_users_30d) },
                    {
                      label: c.activeAccounts,
                      value:
                        activity.active_accounts_30d === null
                          ? empty
                          : numbers.format(activity.active_accounts_30d),
                    },
                  ]}
                />
              </>
            ) : (
              <Text variant="body-sm">{c.noActivity}</Text>
            )}
          </Section>
          {trend.length > 1 && (
            <>
              <LineChart
                label={c.trend}
                categoryLabel={c.trendDay}
                categories={trendDays}
                formatValue={(value) => numbers.format(value)}
                series={[
                  {
                    id: 'active',
                    label: c.activeDay,
                    values: trend.map((row) => row.active_users_1d),
                  },
                  { id: 'new', label: c.newUsers, values: trend.map((row) => row.new_users) },
                ]}
              />
              <LineChart
                label={c.registeredUsers}
                categoryLabel={c.trendDay}
                categories={trendDays}
                formatValue={(value) => numbers.format(value)}
                series={[
                  {
                    id: 'registered',
                    label: c.registeredUsers,
                    values: trend.map((row) => row.registered_users),
                  },
                ]}
              />
            </>
          )}
        </Card>
      ),
    },
    {
      value: 'plans',
      label: t.products.tabs.plans,
      icon: 'coin',
      content: (
        <Card className="grid gap-(--w-space-4) wrap-anywhere">
          {!catalog ? (
            noCatalog
          ) : catalog.plans.length === 0 ? (
            <EmptyState title={empty} />
          ) : (
            <ul className="grid gap-(--w-space-4) lg:grid-cols-2">
              {catalog.plans.map((plan) => (
                <li key={plan.code} className="grid content-start gap-(--w-space-2)">
                  <div className="flex flex-wrap items-center gap-(--w-space-2)">
                    <Heading level={2} variant="label-md">
                      {plan.name[locale]}
                    </Heading>
                    <StatusBadge tone={PLAN_TONES[plan.status]}>
                      {c.planStatuses[plan.status]}
                    </StatusBadge>
                    {plan.is_featured && <Badge>{c.featured}</Badge>}
                    {plan.badge && <Badge>{plan.badge[locale]}</Badge>}
                  </div>
                  <Text variant="body-sm" tone="secondary">
                    {plan.description[locale]}
                  </Text>
                  <Badge>{c.pricingModes[plan.pricing_mode]}</Badge>
                  {price(plan)}
                  {plan.limits.length > 0 && (
                    <DetailList
                      label={c.limits}
                      items={plan.limits.map((limit) => ({
                        id: limit.key,
                        label: limit.label[locale],
                        value: limitValue(limit),
                      }))}
                    />
                  )}
                  {plan.feature_codes.length > 0 && (
                    <Text variant="caption" tone="secondary">
                      {c.includedFeatures}:{' '}
                      {plan.feature_codes.map((code) => featureNames.get(code) ?? code).join(', ')}
                    </Text>
                  )}
                  <Text variant="caption" tone="secondary">
                    {c.cta}: {plan.cta_label[locale]}
                  </Text>
                </li>
              ))}
            </ul>
          )}
        </Card>
      ),
    },
    {
      value: 'features',
      label: t.products.tabs.features,
      icon: 'stack',
      content: (
        <Card className="wrap-anywhere">
          {!catalog ? (
            noCatalog
          ) : catalog.features.length === 0 ? (
            <EmptyState title={empty} />
          ) : (
            <ul>
              {catalog.features.map((feature) => (
                <li key={feature.code}>
                  <Row
                    label={feature.name[locale]}
                    className="flex-wrap wrap-anywhere"
                    actions={
                      <div className="flex flex-wrap gap-(--w-space-2)">
                        {feature.is_highlighted && <Badge>{c.highlighted}</Badge>}
                        <StatusBadge tone={FEATURE_TONES[feature.status]}>
                          {c.featureStatuses[feature.status]}
                        </StatusBadge>
                      </div>
                    }
                  >
                    <Text variant="body-sm">{feature.summary[locale]}</Text>
                    <Text variant="caption" tone="secondary">
                      <Code>{feature.category}</Code>
                      {feature.docs_path && ` · ${c.docsPath}: ${feature.docs_path}`}
                    </Text>
                  </Row>
                </li>
              ))}
            </ul>
          )}
        </Card>
      ),
    },
    {
      value: 'faqs',
      label: t.products.tabs.faqs,
      icon: 'chat-circle',
      content: (
        <Card className="wrap-anywhere">
          {!catalog ? (
            noCatalog
          ) : catalog.faqs.length === 0 ? (
            <EmptyState title={empty} />
          ) : (
            <ul className="grid gap-(--w-space-4)">
              {catalog.faqs.map((faq) => (
                <li key={faq.code} className="grid gap-(--w-space-1)">
                  <div className="flex flex-wrap items-center gap-(--w-space-2)">
                    <Heading level={2} variant="label-md">
                      {faq.question[locale]}
                    </Heading>
                    <StatusBadge tone={faq.is_published ? 'success' : 'neutral'}>
                      {faq.is_published ? c.published : c.unpublished}
                    </StatusBadge>
                  </div>
                  <Text variant="body-sm">{faq.answer[locale]}</Text>
                  <Text variant="caption" tone="secondary">
                    {c.faqCategories[faq.category]} · {c.surfaces}:{' '}
                    {faq.surfaces.map((surface) => c.faqSurfaces[surface]).join(', ')}
                  </Text>
                </li>
              ))}
            </ul>
          )}
        </Card>
      ),
    },
    {
      value: 'clients',
      label: t.products.tabs.clients,
      icon: 'users',
      content: (
        <Card>
          {!profile?.clients.length ? (
            <EmptyState title={profile ? empty : p.none} />
          ) : (
            <ul aria-label={c.clients}>
              {profile.clients.map((client) => (
                <li key={client.name}>
                  <Row
                    label={client.name}
                    className="flex-wrap wrap-anywhere"
                    actions={
                      client.url ? (
                        <Link
                          href={client.url}
                          externalLabel={t.common.newTab}
                          aria-label={`${t.common.openExternal} ${client.name}`}
                        >
                          {t.common.openExternal}
                        </Link>
                      ) : undefined
                    }
                  >
                    {client.segment && <Badge>{client.segment}</Badge>}
                  </Row>
                </li>
              ))}
            </ul>
          )}
        </Card>
      ),
    },
    {
      value: 'links',
      label: t.products.tabs.links,
      icon: 'link',
      content: (
        <Card className="grid gap-(--w-space-5) wrap-anywhere">
          <Section title={c.environments}>
            {!profile?.environments.length ? (
              <Text variant="body-sm">{empty}</Text>
            ) : (
              <ul className="grid gap-(--w-space-3) lg:grid-cols-3">
                {profile.environments.map((environment) => (
                  <li key={environment.name}>
                    <Row
                      label={p.environmentNames[environment.name]}
                      className="flex-wrap wrap-anywhere"
                    >
                      <span className="flex flex-wrap gap-(--w-space-3)">
                        {(
                          [
                            [p.app, environment.app_url],
                            [p.docs, environment.docs_url],
                            [p.api, environment.api_url],
                          ] as const
                        ).map(([label, url]) =>
                          url ? (
                            <Link
                              key={label}
                              href={url}
                              externalLabel={t.common.newTab}
                              aria-label={`${label} ${p.environmentNames[environment.name]}`}
                            >
                              {label}
                            </Link>
                          ) : null,
                        )}
                      </span>
                    </Row>
                  </li>
                ))}
              </ul>
            )}
          </Section>
          <Section title={c.links}>
            {!profile?.links.length ? (
              <Text variant="body-sm">{empty}</Text>
            ) : (
              <ul>
                {profile.links.map((link) => (
                  <li key={`${link.kind}-${link.url}`}>
                    <Row
                      label={link.label}
                      className="flex-wrap wrap-anywhere"
                      actions={
                        <Link
                          href={link.url}
                          externalLabel={t.common.newTab}
                          aria-label={`${t.common.openExternal} ${link.label}`}
                        >
                          {t.common.openExternal}
                        </Link>
                      }
                    >
                      <Badge>{p.linkKinds[link.kind]}</Badge>
                    </Row>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </Card>
      ),
    },
    {
      value: 'public',
      label: t.products.tabs.public,
      icon: 'globe',
      content: (
        <Card className="grid gap-(--w-space-5) wrap-anywhere">
          {!product ? (
            noCatalog
          ) : (
            <>
              <div className="grid gap-(--w-space-4) sm:grid-cols-2">
                {(['es', 'en'] as const).map((language) => (
                  <section
                    key={language}
                    lang={language}
                    className="grid content-start gap-(--w-space-2)"
                  >
                    <Heading level={2} variant="label-md">
                      {language === 'es' ? t.products.spanish : t.products.english}
                    </Heading>
                    <DetailList
                      columns={1}
                      items={[
                        { id: 'tagline', label: c.tagline, value: product.tagline[language] },
                        {
                          id: 'headline',
                          label: c.headline,
                          value: product.value_proposition.headline[language],
                        },
                        {
                          id: 'subheadline',
                          label: c.subheadline,
                          value: product.value_proposition.subheadline[language],
                        },
                      ]}
                    />
                    <Text variant="body-sm" tone="secondary">
                      {product.summary[language]}
                    </Text>
                  </section>
                ))}
              </div>
              {(
                [
                  [c.differentiators, product.value_proposition.differentiators],
                  [c.audiences, product.value_proposition.audiences],
                ] as const
              ).map(([title, entries]) => (
                <Section key={title} title={title}>
                  {entries.length === 0 ? (
                    <Text variant="body-sm">{empty}</Text>
                  ) : (
                    <ul>
                      {entries.map((entry) => (
                        <li key={entry.code}>
                          <Row label={entry.title[locale]} className="flex-wrap wrap-anywhere">
                            <Text variant="body-sm">{entry.description[locale]}</Text>
                          </Row>
                        </li>
                      ))}
                    </ul>
                  )}
                </Section>
              ))}
              {product.waitlist_url && (
                <DetailList
                  columns={1}
                  items={[
                    {
                      id: 'waitlist',
                      label: c.waitlist,
                      value: (
                        <Link href={product.waitlist_url} externalLabel={t.common.newTab}>
                          {product.waitlist_url}
                        </Link>
                      ),
                    },
                  ]}
                />
              )}
            </>
          )}
        </Card>
      ),
    },
  ];
}
