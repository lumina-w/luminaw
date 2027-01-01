import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageState } from '@/components/layout/PageState';
import { LanguageProvider } from '@/contexts/LanguageContext';

const show = (props: Parameters<typeof PageState>[0]) =>
  render(
    <LanguageProvider>
      <PageState {...props} />
    </LanguageProvider>,
  );

describe('PageState', () => {
  it('shows the wait before anything else', () => {
    show({ loading: true, failed: true, empty: 'No clients' });
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.queryByText('No clients')).not.toBeInTheDocument();
  });

  it('shows the failure before the lack of data', () => {
    show({ loading: false, failed: true, error: 'It broke', empty: 'No clients' });
    expect(screen.getByText('It broke')).toBeInTheDocument();
    expect(screen.queryByText('No clients')).not.toBeInTheDocument();
  });

  it('shows the lack of data', () => {
    show({ loading: false, empty: 'No clients' });
    expect(screen.getByText('No clients')).toBeInTheDocument();
  });
});
