import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyState } from '@/components/molecules/empty-state';

describe('EmptyState', () => {
  it('says what is empty in a heading of the page outline (WCAG 1.3.1)', () => {
    render(
      <EmptyState
        action={<button type="button">Add a client</button>}
        className="mt-2"
        data-testid="empty"
        description="Add the first one."
        level={3}
        title="No clients yet"
      />,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'No clients yet' })).toHaveClass(
      'w-text--heading-sm',
    );
    expect(screen.getByText('Add the first one.')).toHaveClass('w-tone--secondary');
    expect(screen.getByRole('button', { name: 'Add a client' })).toBeInTheDocument();
    expect(screen.getByTestId('empty')).toHaveClass('mt-2');
  });

  it('writes only the title when it has nothing else', () => {
    render(<EmptyState data-testid="empty" title="No results" />);
    expect(screen.getByTestId('empty').children).toHaveLength(1);
  });
});
