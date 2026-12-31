import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CohortGrid, type CohortGridProps } from '@/components/organisms/cohort-grid';

const props: CohortGridProps = {
  label: 'Retention',
  cohortLabel: 'Cohort',
  periods: ['M0', 'M1'],
  rows: [{ label: 'Sep', size: 3, values: [1, null] }],
};

describe('CohortGrid', () => {
  it('is a table with its title and headers (WCAG 1.3.1)', () => {
    render(<CohortGrid {...props} />);
    expect(screen.getByRole('table', { name: 'Retention' })).toBeInTheDocument();
    expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
      'Cohort',
      'M0',
      'M1',
    ]);
    expect(screen.getByRole('rowheader', { name: 'Sep' })).toBeInTheDocument();
  });

  it('writes the figure of every tinted cell (WCAG 1.4.1)', () => {
    const { container } = render(<CohortGrid {...props} />);
    expect(screen.getByText('100%')).toHaveStyle({ '--level': '100%' });
    expect(container.querySelector('[data-level="none"]')).toBeEmptyDOMElement();
  });

  it('takes focus to scroll with the keyboard (WCAG 2.1.1)', () => {
    render(<CohortGrid {...props} />);
    expect(screen.getByRole('region', { name: 'Retention' })).toHaveAttribute('tabindex', '0');
  });

  it('adds the sizes, formats the shares and keeps the tint in range', () => {
    render(
      <CohortGrid
        {...props}
        formatValue={(value) => value.toFixed(1)}
        rows={[{ label: 'Sep', size: 3, values: [1.4, 0.5] }]}
        sizeLabel="Accounts"
      />,
    );
    expect(screen.getByRole('columnheader', { name: 'Accounts' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '3' })).toBeInTheDocument();
    expect(screen.getByText('1.4')).toHaveAttribute('data-level', '100');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <CohortGrid {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
