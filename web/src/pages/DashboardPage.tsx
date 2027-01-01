import { localizeSeededText } from '@/i18n/translations';
import { LoadingPage } from '@/components/layout/LoadingPage';
import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Badge,
  Card,
  DashboardPage as DashboardPageTemplate,
  EmptyState,
  Notice,
  Row,
  SectionCard,
  StatGrid,
  StatusBadge,
  Text,
  internalNavigation,
} from '@luminaw/ui';
import { useLanguage } from '@/contexts/LanguageContext';
import { apiRequest } from '@/lib/api';
import type { DashboardPayload } from '@/types/api';
import { useAuth } from '@/contexts/AuthContext';
import { AttentionPanel } from '@/components/attention/AttentionPanel';
import { ExecutiveSummaryPanel } from '@/pages/OfficePages';
import { BriefingPanel } from '@/pages/OrchestrationPages';

export function DashboardPage() {
  const { locale, t } = useLanguage();
  const { auth } = useAuth();
  const navigate = useNavigate();
  const executive = auth.user?.role === 'owner' || auth.user?.role === 'read_only';
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest<DashboardPayload>('/api/v1/dashboard/')
      .then((res) => {
        if (active) setData(res);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  // The figures are plain links of the library; the router opens them without a reload.
  function handleFigureClick(event: MouseEvent) {
    const destination = internalNavigation(event);
    if (destination) {
      event.preventDefault();
      navigate(destination.pathname);
    }
  }

  if (failed) {
    return <Notice tone="danger">{t.dashboard.loadError}</Notice>;
  }
  if (!data) {
    return <LoadingPage />;
  }

  const numbers = new Intl.NumberFormat(locale);
  const dates = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' });
  const kpis = [
    { label: t.dashboard.activeProducts, value: data.kpis.active_products, to: '/products' },
    { label: t.dashboard.activeServices, value: data.kpis.active_services, to: '/services' },
    { label: t.dashboard.clients, value: data.kpis.total_clients, to: '/crm' },
    { label: t.dashboard.openSales, value: data.kpis.open_opportunities, to: '/sales' },
  ];
  const followups = [
    {
      kind: 'overdue',
      title: t.dashboard.overdueFollowups,
      items: data.overdue_followups,
    },
    {
      kind: 'today',
      title: t.dashboard.todayFollowups,
      items: data.today_followups,
    },
  ];

  return (
    <DashboardPageTemplate
      header={
        <>
          <AttentionPanel limit={8} />
          {executive && <ExecutiveSummaryPanel />}
          {executive && <BriefingPanel />}
        </>
      }
      stats={
        <div onClick={handleFigureClick}>
          <StatGrid
            items={kpis.map(({ label, value, to }) => ({
              id: to,
              label,
              value: numbers.format(value),
              href: to,
            }))}
          />
        </div>
      }
    >
      {followups.map(({ kind, title, items }) => (
        <SectionCard
          key={kind}
          title={title}
          badge={
            kind === 'overdue' && items.length > 0 ? (
              <StatusBadge tone="danger">{numbers.format(items.length)}</StatusBadge>
            ) : (
              <Badge>{numbers.format(items.length)}</Badge>
            )
          }
        >
          {items.length === 0 ? (
            <EmptyState title={t.dashboard.noFollowups} level={3} />
          ) : (
            <ul>
              {items.map((opportunity) => (
                <li key={opportunity.id}>
                  <Row
                    label={opportunity.party_name}
                    className="flex-wrap wrap-anywhere"
                    actions={
                      kind === 'overdue' ? (
                        <StatusBadge tone="danger">
                          <time dateTime={opportunity.follow_up_date}>
                            {dates.format(new Date(`${opportunity.follow_up_date}T00:00:00`))}
                          </time>
                        </StatusBadge>
                      ) : (
                        <StatusBadge tone="info">
                          {t.sales.stages[opportunity.stage] ?? opportunity.stage}
                        </StatusBadge>
                      )
                    }
                  >
                    <Text variant="body-sm">{opportunity.next_action}</Text>
                  </Row>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>
      ))}

      <SectionCard title={t.dashboard.activeProducts} className="col-span-full">
        {data.active_products.length === 0 ? (
          <EmptyState title={t.common.empty} level={3} />
        ) : (
          <div className="grid gap-(--w-space-3) sm:grid-cols-2 xl:grid-cols-3">
            {data.active_products.map((product) => (
              <Link key={product.id} to={`/products/${product.slug}`} className="grid min-w-0">
                <Card asChild className="grid content-start gap-(--w-space-2) wrap-anywhere">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-(--w-space-2)">
                      <Text asChild variant="label-md" tone="link">
                        <span>{product.name}</span>
                      </Text>
                      <StatusBadge tone={product.is_public ? 'success' : 'neutral'}>
                        {product.is_public ? t.common.public : t.common.internal}
                      </StatusBadge>
                    </div>
                    <Text variant="body-sm" tone="secondary" className="line-clamp-2">
                      {localizeSeededText(product.description, locale)}
                    </Text>
                    {product.client_count !== undefined && (
                      <Text variant="caption" tone="secondary">
                        {numbers.format(product.client_count)} {t.common.clientsCount}
                      </Text>
                    )}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </SectionCard>
    </DashboardPageTemplate>
  );
}
