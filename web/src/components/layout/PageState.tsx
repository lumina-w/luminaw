import { DataState } from '@luminaw/ui';
import { LoadingPage } from '@/components/layout/LoadingPage';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * What a page shows instead of its data: the wait, the failure or the lack of data, in that order.
 * Without `empty`, a page that is not loading has failed.
 */
export function PageState({
  loading,
  failed = false,
  error,
  empty,
}: {
  loading: boolean;
  failed?: boolean;
  /** The message of the failure; the general one when left out. */
  error?: string;
  /** The message when there is nothing to show. */
  empty?: string;
}) {
  const { t } = useLanguage();
  return (
    <DataState
      status={loading ? 'loading' : failed || empty === undefined ? 'error' : 'empty'}
      loading={<LoadingPage />}
      loadingLabel={t.common.loading}
      error={{ title: error ?? t.work.loadError }}
      empty={{ title: empty ?? t.common.empty }}
    />
  );
}
