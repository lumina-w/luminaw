import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LineChart, type LineChartProps } from '@/components/organisms/line-chart';

const props: LineChartProps = {
  label: 'Income',
  categoryLabel: 'Month',
  categories: ['Jan', 'Feb'],
  series: [{ id: 'a', label: 'Income', values: [1, 3] }],
};

describe('LineChart', () => {
  it('hides the drawing and carries the values in a table (WCAG 1.1.1)', () => {
    const { container } = render(<LineChart {...props} formatValue={(value) => `${value}u`} />);
    expect(container.querySelector('svg')?.closest('[aria-hidden="true"]')).not.toBeNull();
    expect(screen.getByRole('table', { name: 'Income' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '3u' })).toBeInTheDocument();
  });

  it('gives the table a header for each series and date (WCAG 1.3.1)', () => {
    render(<LineChart {...props} />);
    expect(screen.getByRole('columnheader', { name: 'Income' })).toBeInTheDocument();
    expect(screen.getByRole('rowheader', { name: 'Feb' })).toBeInTheDocument();
  });

  it('draws one line per series and fills only a single one', () => {
    const { container, rerender } = render(<LineChart {...props} area />);
    expect(container.querySelectorAll('polygon')).toHaveLength(1);
    rerender(
      <LineChart
        {...props}
        area
        series={[...props.series, { id: 'b', label: 'Expenses', values: [2, -1] }]}
      />,
    );
    expect(container.querySelectorAll('polyline')).toHaveLength(2);
    expect(container.querySelectorAll('polygon')).toHaveLength(0);
    expect(container.querySelector('[data-zero]')).not.toBeNull();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <LineChart {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });

  it('thins the labels of many categories and keeps them all in the table (WCAG 1.1.1)', () => {
    const days = Array.from({ length: 30 }, (_, index) => `Day ${index + 1}`);
    const { container } = render(
      <LineChart
        label="Active users"
        categoryLabel="Day"
        categories={days}
        series={[{ id: 'users', label: 'Users', values: days.map((_, index) => index) }]}
      />,
    );
    const shown = [...container.querySelectorAll('[aria-hidden="true"] span')].filter((label) =>
      label.textContent?.startsWith('Day '),
    );
    expect(shown).toHaveLength(6);
    expect(screen.getAllByRole('rowheader')).toHaveLength(30);
  });
});
