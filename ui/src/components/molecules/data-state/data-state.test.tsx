import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DataState, type DataStateProps } from '@/components/molecules/data-state';

const base: Omit<DataStateProps, 'status'> = {
  empty: { title: 'No clients yet', description: 'Create one.' },
  error: {
    title: 'It did not load',
    description: 'Try later.',
    action: <button type="button">Try again</button>,
  },
  loadingLabel: 'Loading the clients',
};
const box = () => document.querySelector('[data-data-state]');

describe('DataState', () => {
  it('says that the data is on its way (WCAG 4.1.3)', () => {
    const { rerender } = render(<DataState {...base} className="mt-2" status="loading" />);
    expect(box()).toHaveAttribute('aria-busy', 'true');
    expect(box()).toHaveClass('mt-2', 'py-8');
    expect(screen.getByRole('status')).toHaveTextContent('Loading the clients');
    rerender(<DataState {...base} loading={<p>skeleton</p>} status="loading" />);
    expect(screen.getByText('skeleton')).toBeInTheDocument();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('says what failed and what to do (WCAG 3.3.1)', () => {
    const { rerender } = render(<DataState {...base} status="error" />);
    expect(screen.getByRole('alert')).toHaveTextContent('It did not load');
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    expect(box()).not.toHaveAttribute('aria-busy');
    rerender(<DataState {...base} error={{ title: 'It did not load' }} status="error" />);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('shows the lack of data, or the data alone', () => {
    const { container, rerender } = render(<DataState {...base} status="empty" />);
    expect(screen.getByRole('heading', { name: 'No clients yet' })).toBeInTheDocument();
    rerender(
      <DataState {...base} status="ready">
        data
      </DataState>,
    );
    expect(container).toHaveTextContent('data');
    expect(box()).toBeNull();
  });
});
